#!/usr/bin/env node
/*
  scripts/build-content-updates.mjs
  ---------------------------------
  بيبني content-updates.json — تاب «جوه الدروس والتطبيقات» في الرئيسية.

  لكل درس (lessons/<رقم>/index.html) وكل تطبيق (apps/<اسم>/index.html):
    - آخر تعديل: التاريخ والساعة بتوقيت القاهرة، من تاريخ git الحقيقي للمسار نفسه
    - سطر واحد: عنوان الكوميت اللي عدّل المسار ده (يعني «اتعمل فيه إيه»)
    - لو آخر كوميت كان تعديل على الموقع كله (لمس ٥ صفحات محتوى أو أكتر)
      بيتعلّم كده، عشان يبان إن ده مش تعديل خاص بالصفحة لوحدها
    - عدد التعديلات على المسار

  مفيش تاريخ ولا كلام مكتوب بإيد — كله من git. عشان كده الملف ده بيتولّد،
  ومحدش بيعدّله. اللي عايز يغيّر السطر اللي بيظهر: يكتب عنوان كوميت واضح بالعربي.

  التشغيل:  node scripts/build-content-updates.mjs
  في GitHub Actions بيشتغل لوحده على كل push (شوف .github/workflows/content-updates.yml)،
  وبعده node scripts/check-content-updates.mjs بيتأكد إن مفيش درس ولا تطبيق ناقص
  وإن البيانات مش أقدم من المحتوى اللي بتوصفه.
*/

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'content-updates.json');
const WINDOW = 400; // آخر كام كوميت نقرأهم عشان نلاقي آخر تعديل خاص بكل صفحة
const WIDE_MIN = 5; // كوميت لمس كام صفحة محتوى يبقى «تعديل على الموقع كله»

// لوحة الرئيسية هي مصدر الأسماء العربية — نفس اللي بيتعرض في الكروت
const strip = (s) =>
  String(s || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function git(args) {
  try {
    return execSync(`git ${args}`, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return '';
  }
}

// ---------------------------------------------------------------- الأسماء

function cardNames() {
  const map = new Map();
  let html = '';
  try {
    html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  } catch {
    return map;
/*
  scripts/build-content-updates.mjs
  ---------------------------------
  بيبني content-updates.json — تاب «جوه الدروس والتطبيقات» في الرئيسية.

  لكل درس (lessons/<رقم>/index.html) وكل تطبيق (apps/<اسم>/index.html):
    - آخر تعديل: التاريخ والساعة بتوقيت القاهرة، من تاريخ git الحقيقي للمسار نفسه
    - سطر واحد: عنوان الكوميت اللي عدّل المسار ده (يعني «اتعمل فيه إيه»)
    - لو آخر كوميت كان تعديل على الموقع كله (لمس ٥ صفحات محتوى أو أكتر)
      بيتعلّم كده، عشان يبان إن ده مش تعديل خاص بالصفحة لوحدها
    - عدد التعديلات على المسار

  مفيش تاريخ ولا كلام مكتوب بإيد — كله من git. عشان كده الملف ده بيتولّد،
  ومحدش بيعدّله. اللي عايز يغيّر السطر اللي بيظهر: يكتب عنوان كوميت واضح بالعربي.

  التشغيل:  node scripts/build-content-updates.mjs
  في GitHub Actions بيشتغل لوحده على كل push (شوف .github/workflows/content-updates.yml)،
  وبعده node scripts/check-content-updates.mjs بيتأكد إن مفيش درس ولا تطبيق ناقص
  وإن البيانات مش أقدم من المحتوى اللي بتوصفه.
*/

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'content-updates.json');
const WINDOW = 400; // آخر كام كوميت نقرأهم عشان نلاقي آخر تعديل خاص بكل صفحة
const WIDE_MIN = 5; // كوميت لمس كام صفحة محتوى يبقى «تعديل على الموقع كله»

// لوحة الرئيسية هي مصدر الأسماء العربية — نفس اللي بيتعرض في الكروت
const strip = (s) =>
  String(s || '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

function git(args) {
  try {
    return execSync(`git ${args}`, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return '';
  }
}

// ---------------------------------------------------------------- الأسماء

function cardNames() {
  const map = new Map();
  let html = '';
  try {
    html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  } catch {
    return map;
  }
  const re = /<a class="card item" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  let m;
  while ((m = re.exec(html))) {
    const href = m[1];
    const body = m[2];
    if (map.has(href)) continue;
    const name = strip((body.match(/class="card-h">([\s\S]*?)<\/span>/) || [])[1]);
    const en = strip((body.match(/class="card-en">([\s\S]*?)<\/span>/) || [])[1]);
    if (name) map.set(href, { name, en });
  }
  return map;
}

// ---------------------------------------------------------------- المسارات

function contentDirs() {
  const out = [];
  for (const top of ['lessons', 'apps']) {
    const base = path.join(ROOT, top);
    if (!fs.existsSync(base)) continue;
    for (const e of fs.readdirSync(base, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      if (!fs.existsSync(path.join(base, e.name, 'index.html'))) continue;
      out.push({ kind: top === 'lessons' ? 'lesson' : 'app', path: `${top}/${e.name}`, href: `/${top}/${e.name}/` });
    }
  }
  return out;
}

function orderDirs(dirs) {
  const num = (p) => {
    const m = p.match(/^lessons\/(\d+)$/);
    return m ? +m[1] : Infinity;
  };
  const lessons = dirs.filter((d) => d.kind === 'lesson').sort((a, b) => {
    const an = num(a.path);
    const bn = num(b.path);
    if (an !== bn) return an - bn;
    return a.path.localeCompare(b.path);
  });
  return [...lessons, ...dirs.filter((d) => d.kind === 'app')];
}

// ---------------------------------------------------------------- توقيت القاهرة

const CAIRO = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Cairo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function cairo(d) {
  const p = {};
  for (const { type, value } of CAIRO.formatToParts(d)) p[type] = value;
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}

// ---------------------------------------------------------------- تاريخ git

// عنوان الكوميت زي ما هو، من غير بادئة المسار اللاتيني («apps: » / «lessons/03: »)
function cleanLine(msg) {
  return String(msg || '')
    .replace(/^[A-Za-z][\w./-]*\s*:\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// كل الكوميتات الأخيرة مع الملفات اللي اتغيرت — نداء git واحد
function recentCommits() {
  const raw = git(`log -${WINDOW} --date=iso-strict --format=%x01%H%x09%cd%x09%s --name-only`);
  const out = [];
  for (const chunk of raw.split('\u0001').slice(1)) {
    const lines = chunk.split('\n').filter((l) => l.trim() !== '');
    if (!lines.length) continue;
    const [sha, when, ...rest] = lines[0].split('\t');
    out.push({ sha, when, msg: rest.join('\t'), files: lines.slice(1) });
  }
  return out;
}

function touchedPaths(files, paths) {
  const hit = new Set();
  for (const f of files) {
    for (const p of paths) if (f === `${p}/index.html` || f.startsWith(`${p}/`)) hit.add(p);
  }
  return hit;
}

// كوميت «جوه الدرس» = كل الملفات اللي اتغيرت فيه جوه مجلد الدرس نفسه بس
function isOwnCommit(files, p) {
  if (!files.length) return false;
  return files.every((f) => f === `${p}/index.html` || f.startsWith(`${p}/`));
}

// كوميت «محتوى» = كل الملفات اللي اتغيرت صفحات دروس/تطبيقات بس —
// مش الصفحة الرئيسية ولا sw.js ولا السكربتات ولا الخطوط ولا الـ workflows
function isContentCommit(files) {
  if (!files.length) return false;
  return files.every((f) => /^(lessons|apps)\/[^/]+\//.test(f));
}

const ARD = '٠١٢٣٤٥٦٧٨٩';
const arN = (n) => String(n).replace(/[0-9]/g, (x) => ARD[+x]);
const hasArabic = (s) => /[\u0600-\u06FF]/.test(String(s || ''));

// عنوان الكوميت بالإنجليزي ما يتعرضش لوحده — بنكتب سطر عربي من عدد الملفات اللي اتغيرت
function arabicLine(files, p) {
  const n = files.filter((f) => f === `${p}/index.html` || f.startsWith(`${p}/`)).length || 1;
  if (n === 1) return 'تعديل في ملف واحد جوه الصفحة';
  if (n === 2) return 'تعديل في ملفين جوه الصفحة';
  return `تعديل في ${arN(n)} ملفات جوه الصفحة`;
}

// ---------------------------------------------------------------- البناء

const names = cardNames();
const dirs = orderDirs(contentDirs());
const paths = dirs.map((d) => d.path);
const commits = recentCommits();

const items = [];
for (const d of dirs) {
  const touching = [];
  const own = [];
  const content = [];
  for (const c of commits) {
    const hit = touchedPaths(c.files, paths);
    if (!hit.has(d.path)) continue;
    const rec = { ...c, pages: hit.size };
    touching.push(rec);
    if (isOwnCommit(c.files, d.path)) own.push(rec);
    if (isContentCommit(c.files)) content.push(rec);
  }
  if (!touching.length) continue; // لسه مفيش تاريخ — الفحص بيرصد الحالة دي
  // آخر تعديل جوه الدرس نفسه؛ ولو مفيش، آخر كوميت لمس المسار (وده تعديل على الموقع كله)
  const scope = own.length ? 'own' : content.length ? 'content' : 'site';
  const last = own.length ? own[0] : content.length ? content[0] : touching[0];
  const count = +(git(`rev-list --count HEAD -- "${d.path}"`).trim() || 0);
  const info = names.get(d.href) || {};
  const lp = cairo(new Date(last.when));

  items.push({
    href: d.href,
    path: d.path,
    kind: d.kind,
    name: info.name || d.path,
    en: info.en || '',
    at: last.when,
    date: lp.date,
    time: lp.time,
    line: hasArabic(cleanLine(last.msg)) ? cleanLine(last.msg) : arabicLine(last.files, d.path),
    raw: cleanLine(last.msg),
    scope,
    sha: last.sha.slice(0, 7),
    commits: count,
    wide: scope === 'site' && last.pages >= WIDE_MIN,
    touched: last.pages,
  });
}

const gen = cairo(new Date());

const out = {
  note: 'تاب «جوه الدروس والتطبيقات» — آخر تعديل واتعمل فيه إيه، من تاريخ git الحقيقي لكل مسار. الملف ده بيتولّد بـ scripts/build-content-updates.mjs؛ متعدّلوش بإيد.',
  generated_at: new Date().toISOString(),
  generated_cairo: gen,
  head: git('rev-parse --short HEAD').trim(),
  count: items.length,
  items,
};

fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n', 'utf8');
const lessons = items.filter((i) => i.kind === 'lesson').length;
const apps = items.filter((i) => i.kind === 'app').length;
console.log(`content-updates.json: ${items.length} عنصر (${lessons} درس · ${apps} تطبيق) · HEAD ${out.head}`);
