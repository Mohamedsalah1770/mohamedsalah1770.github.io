#!/usr/bin/env node
/*
  links/build.mjs
  ----------------
  بيبني links/links.json من الريبو نفسه — مفيش لستة بتتعدل بإيد.

  بيقرا:
    - كل صفحة index.html جوه apps/ و lessons/، وأي .html في apps/
    - index.html الرئيسي عشان ياخد الأسماء والشيبس واللينكات الخارجية (درايف و files.instinct.com)
    - تاريخ الـ commits من git (شارة ثابت / بيتحدّث / جديد + قسم «اللي اتغير»)
  وبيكتب:
    links/links.json

  التشغيل:  node links/build.mjs
  في GitHub Actions بيشتغل لوحده على كل push (شوف .github/workflows/links.yml).
*/

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'links', 'links.json');
const META = path.join(ROOT, 'links', 'meta.json');

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const ar = (s) => String(s).replace(/[0-9]/g, (d) => AR_DIGITS[+d]);
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const TODAY = new Date();

const strip = (s) =>
  String(s || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// بيرجّع النص الداخلي لكل <span class="cls"> ... </span> (بـ nesting)
function spans(html, cls) {
  const out = [];
  const open = `<span class="${cls}">`;
  let i = 0;
  while ((i = html.indexOf(open, i)) > -1) {
    let j = i + open.length;
    let depth = 1;
    while (depth > 0) {
      const no = html.indexOf('<span', j);
      const nc = html.indexOf('</span>', j);
      if (nc === -1) break;
      if (no !== -1 && no < nc) {
        depth++;
        j = no + 5;
      } else {
        depth--;
        j = nc + 7;
      }
    }
    out.push(html.slice(i + open.length, j - 7));
    i = j;
  }
  return out;
}

const read = (p) => {
  try {
    return fs.readFileSync(path.join(ROOT, p), 'utf8');
  } catch {
    return '';
  }
};

function git(cmd) {
  try {
    return execSync(cmd, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return '';
  }
}

/* ---------------------------------------------------------------- dashboard */

// كروت index.html: الاسم العربي، الإنجليزي، الشيبس، ونوع الكارت
function parseDashboard(html) {
  const cards = new Map(); // href -> card
  const order = [];
  const re = /<(a|div)\b([^>]*class="(?:card|empty) item"[^>]*)>([\s\S]*?)<\/(?:a|div)>/g;
  let m;
  while ((m = re.exec(html))) {
    const attrs = m[2];
    const body = m[3];
    const href = (attrs.match(/href="([^"]+)"/) || [])[1] || '';
    const emptyName = strip((body.match(/class="empty-name">([\s\S]*?)<\/span>/) || [])[1] || '');
    const arName = strip(spans(body, 'card-h')[0]) || emptyName.split('—')[0].trim();
    const en = strip(spans(body, 'card-en')[0]);
    const chips = spans(body, 'chip').map(strip).filter(Boolean);
    const pill = strip((spans(body, 'pill pill-mut')[0] || '') + '') || strip((body.match(/class="pill pill-[a-z]+">([^<]*)</) || [])[1]);
    const src = strip(spans(body, 'src')[0]);
    const card = { href, ar: arName, en, chips, pill, src, emptyNote: (emptyName.split('—')[1] || '').trim() };
    if (href && !cards.has(href)) {
      cards.set(href, card);
      order.push(href);
    }
  }
  // هيدرات المجموعات (فولدرات درايف الفاضية): <a class="grp-h grp-h--empty" href="...">
  const groups = [];
  const gre = /<a class="grp-h[^"]*"\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  let g;
  while ((g = gre.exec(html))) {
    const href = g[1];
    const body = g[2];
    const name = strip((body.match(/<bdi>([\s\S]*?)<\/bdi>/) || [])[1]);
    const arSub = strip((body.match(/class="grp-ar">([\s\S]*?)<\/span>/) || [])[1]);
    const pill = strip((body.match(/class="pill pill-[a-z]+">([\s\S]*?)<\/span>/) || [])[1]);
    groups.push({ href, name, arSub, pill });
    if (!cards.has(href)) order.push(href);
  }
  return { cards, groups, order };
}

// مجموعات الدروس: كل <div class="group"> في الداشبورد = اضطراب، وكروته هما دروسه
function groupsOf(html) {
  const map = new Map();
  for (const chunk of html.split('<div class="group">').slice(1)) {
    const head = chunk.match(/<h3 class="grp-h">([\s\S]*?)<\/h3>/);
    if (!head) continue;
    const en = strip((head[1].match(/<bdi>([\s\S]*?)<\/bdi>/) || [])[1]);
    const ar = strip((head[1].match(/class="grp-ar">([\s\S]*?)<\/span>/) || [])[1]);
    const re = /<a class="card item" href="([^"]+)"/g;
    let m;
    while ((m = re.exec(chunk))) map.set(m[1], { ar, en });
  }
  return map;
}

/* ---------------------------------------------------------------- discovery */

const SKIP_DIRS = new Set(['.git', 'node_modules', 'links', 'icons', '.github']);

// نسخ تطبيق الفارما المؤرَّخة (pharma/v/<build>.html) مش صفحات — الصفحة الحقيقية
// هي مسار الـ base اللي بيحوّل على أحدث نسخة، فالنسخ القديمة ما تتسجّلش في اللينكات.
const VERSIONED_BUILD = /^general-practice\/apps\/pharma\/v\/[^/]+\.html$/;

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const rel = dir ? `${dir}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(rel, acc);
    } else if (entry.name.endsWith('.html')) {
      acc.push(rel);
    }
  }
  return acc;
}

function routeOf(file) {
  if (file === 'index.html') return '/';
  if (file.endsWith('/index.html')) return '/' + file.slice(0, -'index.html'.length);
  return '/' + file;
}

function categoryOf(route) {
  if (/^\/apps\/[^/]+\/$/.test(route)) return 'apps';
  if (/^\/lessons\/\d+\/$/.test(route)) return 'lessons';
  if (/^\/lessons\//.test(route)) return 'pages';
  if (/^\/apps\/[^/]+\.html$/.test(route)) return 'pages';
  if (/^https?:\/\/drive\.google\.com/.test(route)) return 'drive';
  if (/^https?:\/\/files\.instinct\.com/.test(route)) return 'files';
  if (/^https?:\/\/github\.com/.test(route)) return 'code';
  return 'pages';
}

/* ---------------------------------------------------------------- git stats */

function statsFor(relPath) {
  const log = git(`git log --date=short --format=%ad -- "${relPath}"`).trim();
  if (!log) return { commits: 0, first: null, recent: 0 };
  const dates = log.split('\n').filter(Boolean);
  const first = dates[dates.length - 1];
  const cutoff = new Date(TODAY.getTime() - 14 * 864e5).toISOString().slice(0, 10);
  const recent = dates.filter((d) => d >= cutoff).length;
  return { commits: dates.length, first, recent };
}

function badgeFor(st) {
  if (!st.first) return 'ثابت';
  const ageDays = Math.floor((TODAY - new Date(st.first + 'T00:00:00Z')) / 864e5);
  if (st.recent >= 2) return 'بيتحدّث'; // اتغيّر أكتر من مرة في آخر أسبوعين
  if (ageDays <= 7) return 'جديد'; // لسه ظاهر
  return 'ثابت';
}

// تاريخ + ساعة الكوميت بتوقيت القاهرة، بنظام ١٢ ساعة: «٩ ديسمبر ٩:٤١ م»
const CAIRO = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Cairo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function cairoParts(d) {
  const p = {};
  for (const { type, value } of CAIRO.formatToParts(d)) p[type] = value;
  return p;
}

function arDate(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return '';
  const p = cairoParts(d);
  const y = +p.year;
  const month = MONTHS[+p.month - 1];
  const day = ar(+p.day);
  const h24 = +p.hour % 24;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  const mins = ar(String(+p.minute).padStart(2, '0'));
  const half = h24 < 12 ? 'ص' : 'م';
  const dateAr = y === TODAY.getFullYear() ? `${day} ${month}` : `${day} ${month} ${ar(y)}`;
  return `${dateAr} ${ar(h12)}:${mins} ${half}`;
}

/* -------------------------------------------------------------------- build */

const meta = JSON.parse(read('links/meta.json') || '{}');
const dashHtml = read('index.html');
const dash = parseDashboard(dashHtml);
const grpByHref = groupsOf(dashHtml);
const pages = walk('').filter((f) => f !== 'links/index.html');
const items = [];

for (const file of pages) {
  if (VERSIONED_BUILD.test(file)) continue; // build مؤرَّخ — بيتسجّل من مسار الـ base
  const route = routeOf(file);
  const html = read(file);
  if (route === '/') continue; // الرئيسية هي الحاوية نفسها
  if (/name="robots"\s+content="noindex"/.test(html) || /http-equiv="refresh"/.test(html)) continue; // ستَب تحويل قديم
  const title = strip((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1]);
  const metaDesc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/) || [])[1] || '';
  const card = dash.cards.get(route) || {};
  const override = (meta.pages || {})[route] || {};

  let name = override.name || card.ar || title.split('|')[0].trim();
  if (route === '/') name = override.name || 'الرئيسية';
  const en = override.en || card.en || '';
  const desc = strip(override.desc || metaDesc || (card.chips || []).join(' · ') || '');

  // صفحة في فولدر: تاريخ الفولدر كله · ملف لوحده: تاريخ الملف نفسه
  const st = statsFor(file.endsWith('/index.html') ? file.slice(0, file.lastIndexOf('/')) : file);
  const grp = grpByHref.get(route) || null;
  const numMatch = name.match(/^\s*(\d+)\s*\./);
  const short = route.startsWith('/lessons/') && numMatch ? `درس ${ar(+numMatch[1])}` : name;
  items.push({
    href: route,
    name,
    short,
    en,
    desc,
    kind: override.kind || card.pill || '',
    badge: badgeFor(st),
    ext: false,
    commits: st.commits,
    ...(grp ? { grp } : {}),
  });
}

// لينكات خارجية: من كروت الداشبورد + اللي في meta.json
for (const href of dash.order) {
  if (!/^https?:/.test(href)) continue;
  const card = dash.cards.get(href);
  const grp = dash.groups.find((g) => g.href === href);
  if (!card && !grp) continue;
  const override = (meta.pages || {})[href] || {};
  const name = override.name || card?.ar || grp?.name || href;
  const autoDesc = card?.chips?.length
    ? card.chips.join(' · ')
    : grp
      ? [grp.arSub, grp.pill].filter(Boolean).join(' · ')
      : card?.emptyNote || '';
  const desc = strip(override.desc || autoDesc);
  items.push({
    href,
    name,
    en: override.en || card?.en || '',
    desc,
    kind: override.kind || (grp ? 'فولدر' : '') || card?.pill || (/drive\.google\.com\/drive\/folders/.test(href) ? 'فولدر' : /drive\.google\.com/.test(href) ? 'ملف' : /files\.instinct\.com/.test(href) ? 'أداة' : ''),
    badge: override.badge || 'ثابت',
    ext: true,
    commits: 0,
  });
}

for (const extra of meta.extra || []) {
  const cat = extra.cat || categoryOf(extra.href);
  items.push({
    href: extra.href,
    name: extra.name,
    en: extra.en || '',
    desc: extra.desc || '',
    kind: extra.kind || '',
    badge: extra.badge || 'ثابت',
    ext: true,
    commits: 0,
    _cat: cat,
  });
}

// كاتيجوري كل لينك — وأي لينك متثبّت في meta.catOf بياخد كاتيجوريته منه
const CAT_OF = meta.catOf || {};
for (const it of items) if (!it._cat) it._cat = CAT_OF[it.href] || categoryOf(it.href);

// استثناءات من meta.json: لينك بيتشال من كاتيجوري معينة بس (مثلاً كارت درس
// مالوش لازمة يظهر في تاب درايف، لأن التاب ده سكاشن).
for (const [cat, hrefs] of Object.entries(meta.hideFromCat || {})) {
  for (const href of hrefs) {
    const hit = items.find((i) => i._cat === cat && i.href === href);
    if (hit) hit._skip = true;
  }
}

const CATS = meta.cats || [
  { id: 'apps', ar: 'التطبيقات', en: 'Apps' },
  { id: 'lessons', ar: 'الدروس', en: 'Lessons' },
  { id: 'pages', ar: 'صفحات', en: 'Pages' },
  { id: 'files', ar: 'أدوات على النت', en: 'Online tools' },
  { id: 'drive', ar: 'درايف', en: 'Drive' },
  { id: 'code', ar: 'الكود', en: 'Code' },
];

const cats = CATS.map((c) => {
  const list = items.filter((i) => i._cat === c.id && !i._skip);
  list.sort((a, b) => {
    const an = parseInt(a.name, 10);
    const bn = parseInt(b.name, 10);
    if (!isNaN(an) && !isNaN(bn) && an !== bn) return an - bn;
    return a.name.localeCompare(b.name, 'ar');
  });
  return { id: c.id, ar: c.ar, en: c.en || '', items: list.map(({ _cat, _skip, ...rest }) => rest) };
}).filter((c) => c.items.length);

// «اللي اتغير»: آخر تغييرات حقيقية، من غير commits توليد اللينكات نفسها.
// لكل commit بنطلّع اسم الصفحات اللي اتغيرت (بالعربي) عشان تبقى مفهومة من غير ما تفتح حاجة.
const nameByPath = items
  .filter((i) => !i.ext)
  .map((i) => ({ p: i.href.replace(/^\//, '').replace(/\/$/, ''), name: i.short || i.name }))
  .sort((a, b) => b.p.length - a.p.length);
nameByPath.push({ p: '', name: 'الرئيسية' });

function pagesOf(sha) {
  const files = git(`git show --name-only --format= ${sha}`).trim().split('\n').filter(Boolean);
  const seen = [];
  for (const f of files) {
    if (f.startsWith('links/')) continue;
    const hit = nameByPath.find((n) => n.p === '' || f === n.p || f.startsWith(n.p + '/'));
    if (hit && !seen.includes(hit.name)) seen.push(hit.name);
  }
  if (seen.length > 3) return [...seen.slice(0, 3), `+${ar(seen.length - 3)}`];
  return seen;
}

const changes = [];
for (const line of git('git log -40 --date=iso-strict --format=%cd%x09%h%x09%s').trim().split('\n')) {
  if (!line) continue;
  const [when, sha, ...rest] = line.split('\t');
  const msg = rest.join('\t').trim();
  if (!msg || /^links: regenerate/.test(msg)) continue;
  const cp = cairoParts(new Date(when));
  const date = `${cp.year}-${cp.month}-${cp.day}`;
  changes.push({ date, dateAr: arDate(when), sha, msg, pages: pagesOf(sha) });
  if (changes.length >= 5) break;
}

const out = {
  site: 'Salah Psych',
  generated_at: new Date().toISOString(),
  count: cats.reduce((n, c) => n + c.items.length, 0),
  changes,
  cats,
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n', 'utf8');

const byCat = cats.map((c) => `${c.ar}: ${c.items.length}`).join(' · ');
console.log(`links.json: ${out.count} لينك (${byCat}) · ${changes.length} تغيير`);
