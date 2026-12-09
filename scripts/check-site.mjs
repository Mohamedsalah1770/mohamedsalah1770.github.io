#!/usr/bin/env node
// فحص الموقع قبل أي push: كروت بدون روابط، لينكات ميتة، كروت في القسم الغلط، أعداد غلط، HTML مكسور.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const problems = [];
const add = (test, sev, where, msg) => problems.push({ test, sev, where, msg });

function read(p) { return fs.readFileSync(path.join(root, p), 'utf8'); }

// ---------- 1) cards in index.html ----------
const html = read('index.html');
const cardRe = /<(a|div)\b[^>]*class="[^"]*\bcard\b[^"]*"[^>]*>/g;
let m, cards = 0, noHref = [];
while ((m = cardRe.exec(html))) {
  cards++;
  const tag = m[0];
  const isA = m[1] === 'a';
  const href = (tag.match(/href="([^"]*)"/) || [])[1];
  const name = (html.slice(m.index, m.index + 900).match(/class="card-h">([^<]*)</) || [])[1] || '(بلا اسم)';
  if (isA && !href) add('B1','error', 'index.html', `كارت <a> بدون href: ${name}`);
  if (!isA) {
    // a div card is only OK if it is a plain text card; report for review
    add('B1','warn', 'index.html', `كارت <div> (مش <a>) — ممكن يبان ميت: ${name}`);
  }
  if (href && !/^(https?:|mailto:|#)/.test(href)) {
    const target = path.join(root, href.replace(/^\//, ''), 'index.html');
    const target2 = path.join(root, href.replace(/^\//, ''));
    if (!fs.existsSync(target) && !fs.existsSync(target2)) add('B1','error', 'index.html', `href داخلي مش موجود (${href}): ${name}`);
  }
}

// duplicate ids
const ids = {};
for (const mm of html.matchAll(/\sid="([^"]+)"/g)) ids[mm[1]] = (ids[mm[1]] || 0) + 1;
for (const [id, n] of Object.entries(ids)) if (n > 1) add('B1','error', 'index.html', `id مكرر ${n} مرات: #${id}`);

// tabs -> panels
const tabs = [...html.matchAll(/data-tab="([^"]+)"/g)].map(x => x[1]);
const panels = [...html.matchAll(/data-panel="([^"]+)"/g)].map(x => x[1]);
for (const t of tabs) if (!panels.includes(t)) add('B1','error', 'index.html', `تاب بدون محتوى: ${t}`);
for (const p of panels) if (!tabs.includes(p)) add('B1','warn', 'index.html', `بانل بدون تاب: ${p}`);

// truncated text (literal template junk)
const htmlNoScript = html.replace(/<script[\s\S]*?<\/script>/g, '');
for (const bad of ["'+", "+'", "undefined", "NaN"]) {
  if (htmlNoScript.includes(bad)) add('B1','error', 'index.html', `نص/كود مقطوع في الصفحة: يحتوي ${JSON.stringify(bad)}`);
}

// ---------- 2) links.json ----------
const linksPath = path.join(root, 'links/links.json');
let data = null;
if (fs.existsSync(linksPath)) {
  data = JSON.parse(fs.readFileSync(linksPath, 'utf8'));
  const declared = new Map(data.cats.map(c => [c.id, c.items.length]));
  const total = [...declared.values()].reduce((a, b) => a + b, 0);
  const head = (data.note || '') + ' ' + (data.title || '');
  const shown = (head.match(/لينك/g) || []).length ? parseInt((head.match(/(\d+)\s*لينك/) || [])[1], 10) : null;
  if (shown && shown !== total) add('B2','error', 'links/links.json', `العدد المكتوب ${shown} لا يساوي عدد الكروت ${total}`);
  const seen = new Set();
  for (const c of data.cats) for (const it of c.items) {
    const cname = c.name || c.label || c.title || c.id;
    if (!it.href) add('B2','error', 'links/links.json', `لينك بدون href في قسم ${cname}: ${it.name}`);
    if (seen.has(it.href)) add('B2','warn', 'links/links.json', `لينك مكرر: ${it.href}`);
    seen.add(it.href);
    const name = (it.name || '').trim();
    if (/^(\d+)\.\s/.test(name) && c.id !== 'drive' && c.id !== 'lessons') {
      add('B2','error', 'links/links.json', `كارت مرقّم داخل قسم مش بتاعه (${cname}): ${name}`);
    }
  }
}

// ---------- 3) كل لينك في links.json لازم يكون ظاهر في index.html ----------
// (تاب اللينكات اتفك وكل حاجة اتوزعت على الرئيسية — ممنوع لينك يضيع)
if (data) {
  const targets = new Set();
  for (const mm of html.matchAll(/href="([^"]+)"/g)) targets.add(mm[1]);
  for (const c of data.cats) for (const it of c.items) {
    if (!it.href) continue;
    if (!targets.has(it.href)) add('B3','error', 'index.html', `لينك في links.json مش موجود على الرئيسية: ${it.href}`);
  }
}

// ---------- 4) سجل التحديثات: JSON سليم، وكل عنصر بتاريخ ووصف، وأحدث الأول ----------
if (fs.existsSync(path.join(root, 'changelog.json'))) {
  let cl = null;
  try {
    cl = JSON.parse(read('changelog.json'));
  } catch (e) {
    add('B4','error', 'changelog.json', 'الملف مش JSON سليم');
  }
  if (cl) {
    const list = cl.entries || [];
    if (!list.length) add('B4','error', 'changelog.json', 'مفيش أي تحديث في السجل');
    const kinds = ['إضافة', 'إصلاح', 'تنظيم'];
    let prev = '9999-99-99';
    for (const e of list) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date || '')) add('B4','error', 'changelog.json', `تاريخ غلط: ${JSON.stringify(e.date)}`);
      if (!e.ar || !String(e.ar).trim()) add('B4','error', 'changelog.json', `تحديث بدون وصف (${e.date})`);
      if (!kinds.includes(e.kind)) add('B4','error', 'changelog.json', `نوع مش معروف (${e.kind}) — استخدم: ${kinds.join(' / ')}`);
      if (e.time !== undefined && e.time !== '' && !/^([01]\d|2[0-3]):[0-5]\d$/.test(e.time)) {
        add('B4','error', 'changelog.json', `وقت غلط (${e.time}) — لازم HH:MM 24 ساعة أو من غير وقت خالص`);
      }
      if (e.date > prev) add('B4','warn', 'changelog.json', `الترتيب مش أحدث الأول عند ${e.date}`);
      prev = e.date;
    }
    const shown = (html.match(/class="item chg"/g) || []).length - 1; // واحد منهم جوه الـscript
    if (shown !== list.length) add('B4','error', 'index.html', `السجل فيه ${list.length} تحديث والرئيسية بتبين ${shown} — شغّل node scripts/build-changelog.mjs`);
  }
}

// ---------- 5) HTTP check ----------
const urls = [];
if (data) for (const c of data.cats) for (const it of c.items) if (/^https?:/.test(it.href || '')) urls.push(it.href);
for (const mm of html.matchAll(/href="(https?:[^"]+)"/g)) urls.push(mm[1]);
const uniq = [...new Set(urls)];
const skipHosts = /files\.instinct\.com|drive\.google\.com|docs\.google\.com|youtube\.com|youtu\.be/;
let bad = 0;
await Promise.all(uniq.map(async (u) => {
  try {
    const r = await fetch(u, { method: 'GET', redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 check-site' } });
    if (!r.ok) { bad++; add('B2','error', 'HTTP', `${r.status} → ${u}`); }
  } catch (e) {
    if (skipHosts.test(u)) { add('B2','warn', 'HTTP', `تعذر الفحص (محتاج متصفح/تسجيل دخول) → ${u}`); }
    else { bad++; add('B2','error', 'HTTP', `فشل الاتصال → ${u}`); }
  }
}));

// ---------- report ----------
const errs = problems.filter(p => p.sev === 'error');
const warns = problems.filter(p => p.sev === 'warn');
const lines = [];
lines.push(`# تقرير فحص الموقع — ${new Date().toISOString().slice(0, 16).replace('T', ' ')}`);
lines.push(`كروت: ${cards} · لينكات: ${uniq.length} · أخطاء: ${errs.length} · تحذيرات: ${warns.length}`);
for (const p of [...errs, ...warns]) lines.push(`- [${p.sev}] ${p.where}: ${p.msg}`);
const report = lines.join('\n');
fs.mkdirSync(path.join(root, 'reports'), { recursive: true });
fs.writeFileSync(path.join(root, 'reports/check-latest.md'), report + '\n');
console.log(report);
process.exit(errs.length ? 1 : 0);
