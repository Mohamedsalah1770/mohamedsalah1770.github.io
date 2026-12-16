#!/usr/bin/env node
// فحص الموقع قبل أي push: كروت بدون روابط، لينكات ميتة، كروت في القسم الغلط، أعداد غلط، HTML مكسور.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { buildStatus, cairo } from './build-status.mjs';
import { checkContentUpdates } from './check-content-updates.mjs';

const root = process.cwd();
const problems = [];
const add = (test, sev, where, msg) => problems.push({ test, sev, where, msg });

function read(p) { return fs.readFileSync(path.join(root, p), 'utf8'); }

// ---------- 1) cards in index.html ----------
const html = read('index.html');

// ---------- 0) the repository root must remain the hub, never an app upload ----------
const rootProblems = [];
const rootBytes = fs.statSync(path.join(root, 'index.html')).size;
const rootTitle = (html.match(/<title>\s*([^<]*?)\s*<\/title>/i) || [])[1]?.trim() || '';
if (rootTitle !== 'Salah Psych') rootProblems.push(`title expected "Salah Psych", got ${JSON.stringify(rootTitle)}`);
// الحجم: مدى معقول بدل رقم بايت واحد — أي تعديل محتوى معتمد بيغيّر الحجم ومش عيب
if (rootBytes < 60000) rootProblems.push(`root index.html صغير بشكل مريب (${rootBytes} بايت؛ الحد الأدنى 60000) — يمكن الملف مقطوع`);
if (rootBytes > 600000) rootProblems.push(`root index.html كبير بشكل مريب (${rootBytes} بايت؛ الحد الأقصى 600000) — يمكن ملف تطبيق نزل مكان الرئيسية`);
// الهيكل: شريط التابات والأقسام الأساسية لازم يكونوا موجودين
if (!/<ul[^>]*class="[^"]*\btabs\b/.test(html)) rootProblems.push('شريط التابات (<ul class="tabs">) مش موجود');
for (const id of ['content', 'tools', 'work', 'refs', 'site', 'updates', 'reports']) {
  if (!new RegExp(`id=["']${id}["']`).test(html)) rootProblems.push(`قسم #${id} مش موجود في الرئيسية`);
}
for (const href of ['/apps/ad/', '/apps/antipsychotics/', '/apps/anxiety/', '/lessons/similar/', '/links/clauses/']) {
  const escaped = href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (!new RegExp(`\\bhref=[\"']${escaped}[\"']`).test(html)) rootProblems.push(`missing hub link ${href}`);
}
for (const problem of rootProblems) add('B7', 'error', 'index.html', `Hub regression: ${problem}`);

const cardRe = /<(a|div)\b[^>]*class="[^"]*\bcard\b[^"]*"[^>]*>/g;
let m, cards = 0, noHref = [];
const hrefName = new Map(); // لينك → اسم الكارت اللي عليه
while ((m = cardRe.exec(html))) {
  cards++;
  const tag = m[0];
  const isA = m[1] === 'a';
  const href = (tag.match(/href="([^"]*)"/) || [])[1];
  const named = (html.slice(m.index, m.index + 900).match(/class="card-h">([^<]*)</) || [])[1];
  const name = named || '(بلا اسم)';
  if (href && name) hrefName.set(href, name);
  if (isA && !href) add('B1','error', 'index.html', `كارت <a> بدون href: ${name}`);
  if (!isA && !named) {
    // div card مقصود بيبقى ليه اسم (card-h) — ده كارت نص مقصود ومش محتاج تحذير.
    // التحذير بس للـdiv اللي من غير اسم، لأنه ساعتها ممكن يبان ميت أو يكون غلطة.
    add('B1','warn', 'index.html', `كارت <div> (مش <a>) من غير اسم — ممكن يبان ميت`);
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
  const norm = (u, baseFile) => {
    if (!u || /^https?:/i.test(u) || u.startsWith('#') || u.startsWith('mailto:')) return u;
    if (u.startsWith('/')) return u;
    return '/' + path.posix.normalize(path.posix.join(path.posix.dirname(baseFile), u));
  };
  const targets = new Set();
  const hop = new Set();
  for (const mm of html.matchAll(/href="([^"]+)"/g)) {
    const u = norm(mm[1], 'index.html');
    targets.add(u);
    if (!u.startsWith('/')) continue;
    const rel = (u.endsWith('/') ? u + 'index.html' : u).replace(/^\//, '');
    const abs = path.join(root, rel);
    try { if (rel.endsWith('.html') && fs.statSync(abs).isFile()) hop.add(rel); } catch (e) {}
  }
  for (const f of hop) {
    for (const mm of read(f).matchAll(/href="([^"]+)"/g)) targets.add(norm(mm[1], f));
  }
  for (const c of data.cats) for (const it of c.items) {
    if (!it.href) continue;
    if (!targets.has(it.href)) add('B3','error', 'index.html', `لينك في links.json مش موجود على الرئيسية ولا على صفحة متوصّلة منها: ${it.href}`);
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
const brokenLinks = [];
await Promise.all(uniq.map(async (u) => {
  const nm = hrefName.get(u) || '';
  try {
    const r = await fetch(u, { method: 'GET', redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 check-site' } });
    if (!r.ok) { bad++; brokenLinks.push({ name: nm, url: u, status: String(r.status) }); add('B2','error', 'HTTP', `${r.status} → ${u}`); }
  } catch (e) {
    if (skipHosts.test(u)) { add('B2','warn', 'HTTP', `تعذر الفحص (محتاج متصفح/تسجيل دخول) → ${u}`); }
    else { bad++; brokenLinks.push({ name: nm, url: u, status: 'فشل الاتصال' }); add('B2','error', 'HTTP', `فشل الاتصال → ${u}`); }
  }
}));

// ---------- 5b) app version/integrity assertions ----------
const baselineFile = path.join(root, 'scripts/app-version-baselines.json');
let appBaselines = {};
try { appBaselines = JSON.parse(fs.readFileSync(baselineFile, 'utf8')); }
catch { add('B9', 'error', 'scripts/app-version-baselines.json', 'App integrity baseline is missing or invalid JSON'); }
const adHtml = read('apps/ad/index.html');
const adBytes = fs.statSync(path.join(root, 'apps/ad/index.html')).size;
const adVersion = (adHtml.match(/window\.AD_VERSION\s*=\s*['\"]([^'\"]+)['\"]/i) || [])[1] || '';
const expectedAdVersion = appBaselines.ad?.expected_version;
if (!expectedAdVersion) add('B8', 'error', 'scripts/app-version-baselines.json', 'Expected antidepressants app version is missing');
else if (adVersion !== expectedAdVersion) add('B8', 'error', 'apps/ad/index.html', `Antidepressants version regression: expected AD_VERSION ${expectedAdVersion}, got ${adVersion || 'missing'}`);
if (adBytes < 1500000) add('B8', 'error', 'apps/ad/index.html', `Antidepressants file is too small (${adBytes} bytes; minimum 1500000)`);
if (!/id=['\"]adVer['\"]/.test(adHtml)) add('B8', 'error', 'apps/ad/index.html', 'Antidepressants version chip element #adVer is missing');

for (const app of ['antipsychotics', 'anxiety']) {
  const appPath = `apps/${app}/index.html`;
  const appHtml = read(appPath);
  const appVersion = (appHtml.match(/window\.AD_VERSION\s*=\s*['\"]([^'\"]+)['\"]/i) || [])[1] || '';
  const expectedVersion = appBaselines[app]?.expected_version;
  if (!expectedVersion) add('B9', 'error', 'scripts/app-version-baselines.json', `Expected ${app} app version is missing`);
  else if (appVersion !== expectedVersion) add('B9', 'error', appPath, `${app} version regression: expected AD_VERSION ${expectedVersion}, got ${appVersion || 'missing'}`);
  if (!/id=['\"]adVer['\"]/.test(appHtml)) add('B9', 'error', appPath, `${app} version chip element #adVer is missing`);
}

// ---------- 6) تسجيل الفحص في reports/checks.json وبناء reports/status.json ----------
const errs = problems.filter(p => p.sev === 'error');
const warns = problems.filter(p => p.sev === 'warn');
const nowIso = cairo(new Date()).iso;
const checksFile = path.join(root, 'reports/checks.json');
let checksData = { entries: [] };
try { checksData = JSON.parse(fs.readFileSync(checksFile, 'utf8')); } catch { /* أول مرة */ }
const prevEntries = (checksData.entries || []).filter(e => e && e.at);
const prevLast = prevEntries.slice().sort((a, b) => Date.parse(b.at) - Date.parse(a.at))[0] || null;
const prevGapH = prevLast ? (Date.now() - Date.parse(prevLast.at)) / 3600000 : null;
checksData.note = 'سجل الفحوص الآلية للموقع — أحدث الأول. بيتكتب لوحده من scripts/check-site.mjs كل مرة بيشتغل (مفيش كتابة بإيد).';
checksData.entries = [{
  at: nowIso,
  ok: errs.length === 0,
  cards,
  links: uniq.length,
  errors: errs.length,
  warnings: warns.length,
  broken: brokenLinks,
}, ...prevEntries].slice(0, 300);
fs.mkdirSync(path.join(root, 'reports'), { recursive: true });
fs.writeFileSync(checksFile, JSON.stringify(checksData, null, 2) + '\n');
buildStatus(root);

// ---------- 7) تاب «التقارير»: الملف سليم، والصفحة متوصلة بيه، والبيانات مش قديمة ----------
const statusFile = path.join(root, 'reports/status.json');
let st = null;
try { st = JSON.parse(fs.readFileSync(statusFile, 'utf8')); }
catch { add('B5', 'error', 'reports/status.json', 'الملف مش موجود أو مش JSON سليم — شغّل node scripts/build-status.mjs'); }
if (st) {
  if (!st.generated_at || isNaN(Date.parse(st.generated_at))) add('B5', 'error', 'reports/status.json', 'مفيش وقت بناء صحيح (generated_at)');
  for (const k of ['site', 'work', 'backup']) if (!st[k]) add('B5', 'error', 'reports/status.json', `قسم ناقص: ${k}`);
  if (!Array.isArray(st.days) || st.days.length !== 7) add('B5', 'error', 'reports/status.json', 'أيام آخر ٧ أيام مش مضبوطة');
  if (!st.site || !st.site.last) add('B5', 'error', 'reports/status.json', 'مفيش ولا فحص مسجّل في site.last');
  if (!st.backup || !Array.isArray(st.backup.days) || !st.backup.days.length) add('B5', 'error', 'reports/status.json', 'سجل النسخ الاحتياطي ناقص');
  if (st.site && st.site.last && Math.abs(Date.parse(st.site.last.at) - Date.parse(nowIso)) > 300000) {
    add('B5', 'error', 'reports/status.json', 'site.last مش من الفحص الحالي — status.json قديم، التاب هيبان ببيانات غلط');
  }
  if (prevGapH !== null && prevGapH > 26) {
    add('B5', 'warn', 'reports/checks.json', `الفحص الليلي واقف — آخر فحص كان قبل ${Math.round(prevGapH)} ساعة`);
  }
  for (const sub of ['health', 'worklog', 'backup-log']) {
    if (!html.includes(`data-sub="${sub}"`)) add('B5', 'error', 'index.html', `تاب فرعي ناقص في التقارير: ${sub}`);
  }
  if (!html.includes('id="reports"')) add('B5', 'error', 'index.html', 'مفيش قسم التقارير في الصفحة');
  if (!html.includes('href="#reports"')) add('B5', 'error', 'index.html', 'تاب التقارير مش في شريط التابات');
  if (!html.includes('/reports/status.json')) add('B5', 'error', 'index.html', 'الصفحة مش بتقرا reports/status.json');
}

// ---------- 8) تاب «جوه الدروس والتطبيقات»: كل درس وتطبيق ليه سطر، والبيانات مش أقدم من المحتوى ----------
if (!html.includes('data-sub="content-upd"')) add('B6', 'error', 'index.html', 'تاب «جوه الدروس والتطبيقات» مش موجود في تاب آخر التحديثات');
if (!html.includes('/content-updates.json')) add('B6', 'error', 'index.html', 'الصفحة مش بتقرا content-updates.json');
if (!html.includes('id="cu-list"')) add('B6', 'error', 'index.html', 'مفيش مكان بيتعرض فيه تحديثات المحتوى (cu-list)');
for (const pr of checkContentUpdates(root)) add(pr.test, pr.sev, pr.where, pr.msg);

// ---------- report ----------
const lines = [];
if (rootProblems.length) {
  let rootCommit = 'غير معروف';
  try { rootCommit = execFileSync('git', ['log', '-1', '--format=%H %s', '--', 'index.html'], { cwd: root, encoding: 'utf8' }).trim() || rootCommit; }
  catch { /* no git metadata in an exported copy */ }
  lines.push(`REGRESSION: الصفحة الرئيسية فقدت حالة الـhub (${rootProblems.join('; ')}). آخر commit غيّر index.html: ${rootCommit}`);
}
lines.push(`# تقرير فحص الموقع — ${new Date().toISOString().slice(0, 16).replace('T', ' ')}`);
lines.push(`كروت: ${cards} · لينكات: ${uniq.length} · أخطاء: ${errs.length} · تحذيرات: ${warns.length}`);
for (const p of [...errs, ...warns]) lines.push(`- [${p.sev}] ${p.where}: ${p.msg}`);
const report = lines.join('\n');
fs.mkdirSync(path.join(root, 'reports'), { recursive: true });
fs.writeFileSync(path.join(root, 'reports/check-latest.md'), report + '\n');
console.log(report);
process.exit(errs.length ? 1 : 0);
