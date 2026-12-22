#!/usr/bin/env node
/**
 * build-home-stats.mjs
 *
 * بيحسب أرقام الصفحة الرئيسية من الملف نفسه بدل ما تكون مكتوبة بالإيد:
 *   - عدد الأقسام الكبيرة  = <section class="sec" id="…">
 *   - عدد التابات في الشريط = <li><a class="tab">
 *   - عدد الكروت           = عناصر class="card item"
 *   - تاريخ آخر تحديث      = تاريخ آخر كوميت (أو تاريخ النهاردة لو مفيش git)
 *
 * بيشتغل وقت البناء (workflow content-updates) وبيقدر يتشغل يدوي:
 *   node scripts/build-home-stats.mjs
 *
 * ملاحظة: السكربت مش بيمسح ولا بيغيّر أي محتوى تاني — بيستبدل الأرقام
 * والتاريخ في الهيرو وفي عدّاد البحث بس، ولو الأرقام مطابقة بيسيب الملف زي ما هو.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const FILE = new URL('../index.html', import.meta.url);
const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

const ar = (n) => String(n).replace(/\d/g, (d) => AR_DIGITS[+d]);

// عدّ الكروت: أي عنصر كلاسه فيه card و item ككلمتين (زي .card.item في الصفحة نفسها)
// — مش بحث نصي على class="card item"، عشان الكروت اللي عليها كلاس زيادة زي "card item crow" تتحسب برضه.
function countCards(fragment) {
  let n = 0;
  for (const m of fragment.matchAll(/class="([^"]*)"/g)) {
    const cl = m[1].split(/\s+/);
    if (cl.includes('card') && cl.includes('item')) n++;
  }
  return n;
}

function countAll(hay, re) {
  return (hay.match(re) || []).length;
}

function lastCommitDate() {
  try {
    const iso = execSync('git log -1 --format=%cs -- index.html', { encoding: 'utf8' }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  } catch { /* مفيش git أو مفيش تاريخ — بنكمل بتاريخ النهاردة */ }
  const now = new Date();
  const cairo = new Date(now.toLocaleString('en-US', { timeZone: 'Africa/Cairo' }));
  return `${cairo.getFullYear()}-${String(cairo.getMonth() + 1).padStart(2, '0')}-${String(cairo.getDate()).padStart(2, '0')}`;
}

const html = readFileSync(FILE, 'utf8');

const sections = countAll(html, /<section class="sec" id="[^"]*"/g);
const tabs = countAll(html, /<li><a class="tab" /g);
const cards = countCards(html);
if (!sections || !tabs || !cards) {
  console.error('مقدرتش أعد الأقسام أو التابات أو الكروت — الملف مش بالشكل المتوقع');
  process.exit(1);
}

const [y, m, d] = lastCommitDate().split('-');
const dateAr = `${ar(+d)} ${MONTHS[+m - 1]} ${ar(+y)}`;

let out = html;

// 1) سطر الهيرو: الأقسام والتابات
const subRe = /<p class="sub">[\s\S]*?<\/p>/;
if (!subRe.test(out)) { console.error('مش لاقي <p class="sub"> في الهيرو'); process.exit(1); }
out = out.replace(subRe,
  `<p class="sub">كل حاجة في مكان واحد — ${ar(sections)} أقسام كبيرة، وتحت كل قسم تفاصيله، وفوق ${ar(tabs)} تابات بتوصلك بيها. وخانة بحث واحدة فوق.</p>`);

// 2) تاريخ آخر تحديث في الهيرو
const metaRe = /<p class="meta">[٠-٩0-9]{1,2} [^<·]{3,12} [٠-٩0-9]{4} · /;
if (!metaRe.test(out)) { console.error('مش لاقي تاريخ آخر تحديث في الهيرو'); process.exit(1); }
out = out.replace(metaRe, `<p class="meta">${dateAr} · `);

// 3) عدّاد البحث (النص الابتدائي قبل ما الجافاسكربت يعدّل)
const countRe = /(<p class="count" id="count" aria-live="polite">)[^<]*(<\/p>)/;
if (!countRe.test(out)) { console.error('مش لاقي عدّاد الكروت'); process.exit(1); }
out = out.replace(countRe, `$1${ar(cards)} كارت$2`);

// 4) عدّاد كل تاب = عدد كروت القسم بتاعه (التابات اللي بتفتح صفحات برّه بتسيب رقمها زي ما هو)
const secIds = [];
for (const mm of html.matchAll(/<section class="sec" id="([^"]*)"/g)) secIds.push({ id: mm[1], at: mm.index });

for (const { id, at } of secIds) {
  const nextAt = secIds.map(s => s.at).filter(x => x > at).sort((a, b) => a - b)[0] ?? html.length;
  const body = html.slice(at, nextAt);
  const n = countCards(body);
  // قسم مفيش فيه كروت (زي «آخر التحديثات» اللي بيتبني بالجافاسكربت) — بنسيب رقمه زي ما هو
  if (n === 0) continue;
  // عدّاد التاب في الشريط العلوي
  const tabRe = new RegExp(`(<a class="tab" href="#${id}">[\\s\\S]*?<span class="n"[^>]*>)[^<]*(</span>)`);
  if (tabRe.test(out)) out = out.replace(tabRe, `$1${ar(n)}$2`);
}

// 5) ختم النسخة تحت تاب التقارير — نفس تاريخ آخر تحديث
const verRe = /(<p class="ver"[^>]*>[\s\S]*?·\s*)[٠-٩0-9]{1,2} [^<]{3,12} [٠-٩0-9]{4}([\s\S]*?<\/p>)/;
if (verRe.test(out)) out = out.replace(verRe, `$1${dateAr}$2`);

// 6) كارت «خط التقدم» — النسبة بتتقرا من apps/progress/progress.json بنفس معادلة الصفحة:
//    round((خطوات خلصت + الخطوات الشغالة × ٠.٥) / كل الخطوات × ١٠٠). لو الملف مش موجود، الرقم بيتشال.
const progChipRe = /(<span class="n" data-progress>)[^<]*(<\/span>)/;
if (progChipRe.test(out)) {
  let pct = null;
  try {
    const data = JSON.parse(readFileSync(new URL('../apps/progress/progress.json', import.meta.url), 'utf8'));
    let done = 0, active = 0, total = 0;
    for (const g of data.groups || []) for (const t of g.tasks || []) for (const st of t.steps || []) {
      total++;
      if (st === 'done') done++;
      else if (st === 'active') active++;
    }
    if (total) pct = Math.round((done + active * 0.5) / total * 100);
  } catch { /* مفيش progress.json — منكتبش رقم من دماغنا */ }
  out = out.replace(progChipRe, pct === null ? '$1—$2' : `$1${ar(pct)}$2`);
}

// 7) عدّادات التابات الفرعية = عدد كروت البانل بتاعها. تاب مفيهوش كروت = من غير رقم خالص.
const panels = [...out.matchAll(/<div class="subpanel" data-sub="([^"]*)"[^>]*>/g)]
  .map(m => ({ id: m[1], at: m.index }));
for (const p of panels) {
  const nextPanel = panels.map(x => x.at).filter(x => x > p.at).sort((a, b) => a - b)[0] ?? out.length;
  const nextSec = out.indexOf('</section>', p.at);
  const end = Math.min(nextPanel, nextSec > 0 ? nextSec : out.length);
  const body = out.slice(p.at, end);
  const n = countCards(body);
  const pillRe = new RegExp(`(<button class="sub-pill[^"]*" type="button" data-sub="${p.id}"[^>]*>[^<]*)(<span class="n">[^<]*<\\/span>)?`);
  if (!pillRe.test(out)) continue;
  out = out.replace(pillRe, n === 0 ? '$1' : `$1<span class="n">${ar(n)}</span>`);
}

if (out === html) {
  console.log(`مفيش تغيير — ${ar(sections)} أقسام · ${ar(tabs)} تابات · ${ar(cards)} كارت · ${dateAr}`);
} else {
  writeFileSync(FILE, out);
  console.log(`اتحدّث — ${ar(sections)} أقسام · ${ar(tabs)} تابات · ${ar(cards)} كارت · ${dateAr}`);
}
