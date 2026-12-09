#!/usr/bin/env node
/*
  scripts/build-status.mjs
  ------------------------
  بيجمّع بيانات تاب «التقارير» في ملف واحد: reports/status.json — وده الملف الوحيد اللي الصفحة بتقراه.

  المصادر (كلها حقيقية، مفيش أرقام مكتوبة بإيد):
    reports/checks.json   ← بيتكتب لوحده من scripts/check-site.mjs كل فحص
    reports/backups.json  ← بيتكتب من scripts/add-backup.mjs (النسخة اليومية)
    changelog.json        ← سجل التعديلات
    الريبو نفسه           ← الدروس والتطبيقات اللي على الموقع، والأقسام اللي لسه من غير درس

  التشغيل:  node scripts/build-status.mjs
  (وبيتنادى لوحده من check-site.mjs و add-backup.mjs)
*/
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';

const TZ = 'Africa/Cairo';
const DAYS = 7;

// تاريخ/وقت القاهرة بصيغة ISO فيها الأوفست الحقيقي (بيتعامل مع التوقيت الصيفي لو رجع)
export function cairo(d = new Date()) {
  const p = new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  })
    .formatToParts(d)
    .reduce((a, x) => ((a[x.type] = x.value), a), {});
  const hour = String(+p.hour % 24).padStart(2, '0');
  const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +hour, +p.minute, +p.second);
  const offMin = Math.round((asUTC - d.getTime()) / 60000);
  const sign = offMin >= 0 ? '+' : '-';
  const abs = Math.abs(offMin);
  return {
    date: `${p.year}-${p.month}-${p.day}`,
    time: `${hour}:${p.minute}`,
    iso: `${p.year}-${p.month}-${p.day}T${hour}:${p.minute}:${p.second}${sign}${String(Math.floor(abs / 60)).padStart(2, '0')}:${String(abs % 60).padStart(2, '0')}`,
  };
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function dayOf(iso) {
  const t = Date.parse(iso);
  if (isNaN(t)) return '';
  return cairo(new Date(t)).date;
}

// آخر ٧ أيام بتوقيت القاهرة — أحدث الأول
export function lastDays(now = new Date()) {
  const out = [];
  for (let i = 0; i < DAYS; i++) out.push(cairo(new Date(now.getTime() - i * 86400000)).date);
  return out;
}

// سطر واحد لكل يوم: آخر فحص اتعمل في اليوم ده (أو null لو مفيش فحص)
function perDay(entries, days, pick) {
  const first = entries.map((e) => dayOf(e.at)).filter(Boolean).sort()[0] || null;
  return days.map((date) => {
    const hits = entries.filter((e) => dayOf(e.at) === date).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
    if (!hits.length) return { date, ok: null, before_log: !first || date < first };
    return pick(hits[0]);
  });
}

function countDirs(dir) {
  try {
    return fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith('.') && d.name !== 'similar')
      .length;
  } catch {
    return 0;
  }
}

function dirSize(dir) {
  let n = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    n += e.isDirectory() ? dirSize(f) : fs.statSync(f).size;
  }
  return n;
}

// وقت آخر كوميت على المجلد — تاريخ حقيقي من الريبو، مش وقت نسخ الملفات
function gitDate(root, rel) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', rel], { cwd: root, encoding: 'utf8' }).trim();
    return out || null;
  } catch {
    return null;
  }
}

// اسم التطبيق من مانيفسته نفسه (مش من كارت الرئيسية، اللي ممكن يكون قديم)
function manifestName(file) {
  try {
    const m = JSON.parse(fs.readFileSync(file, 'utf8'));
    return m.name || m.short_name || null;
  } catch {
    return null;
  }
}

// كروت الصفحة: href → الاسم اللي مكتوب عليها
function cardIndex(html) {
  const map = new Map();
  for (const chunk of html.split('<a class="card item"').slice(1)) {
    const href = (chunk.match(/^[^>]*href="([^"]*)"/) || [])[1];
    const name = (chunk.match(/<span class="card-h">([^<]*)<\/span>/) || [])[1];
    if (href && name && !map.has(href)) map.set(href, name);
  }
  return map;
}

export function buildStatus(root = process.cwd()) {
  const p = (...x) => path.join(root, ...x);
  const now = new Date();
  const today = cairo(now).date;
  const days = lastDays(now);

  const checks = (readJson(p('reports/checks.json'), { entries: [] }).entries || []).filter((e) => e && e.at);
  const backups = (readJson(p('reports/backups.json'), { entries: [] }).entries || []).filter((e) => e && e.at);
  const chg = readJson(p('changelog.json'), { entries: [] }).entries || [];
  const html = fs.readFileSync(p('index.html'), 'utf8');

  const normBroken = (list) =>
    (list || []).map((b) => (typeof b === 'string' ? { name: '', url: b, status: '' } : b));
  const lastCheck = checks.slice().sort((a, b) => Date.parse(b.at) - Date.parse(a.at))[0] || null;
  const lastBackup = backups.slice().sort((a, b) => Date.parse(b.at) - Date.parse(a.at))[0] || null;
  const lastOkBackup = backups.filter((b) => b.ok).sort((a, b) => Date.parse(b.at) - Date.parse(a.at))[0] || null;

  const siteDays = perDay(checks, days, (c) => ({
    date: dayOf(c.at), at: c.at, ok: !!c.ok,
    errors: c.errors | 0, warnings: c.warnings | 0,
    broken: (c.broken || []).length, links: c.links | 0,
  }));

  const backupDays = perDay(backups, days, (b) => ({
    date: dayOf(b.at), at: b.at, ok: !!b.ok,
    where: b.where || '', size: b.size || '', note: b.note || '',
  }));

  // اللي اتعدّل النهارده + عدّاد كل يوم من آخر ٧ أيام
  const todayEntries = chg
    .filter((e) => e.date === today)
    .map((e) => ({ time: e.time || '', kind: e.kind || '', ar: e.ar || '' }));
  const workDays = days.map((date) => ({ date, count: chg.filter((e) => e.date === date).length }));

  // اللي لسه ناقص: أقسام مكتوب عليها «لسه مفيش درس على الموقع»، وفراغات جوّه الأقسام
  const missing = [];
  for (const chunk of html.split('<a class="card item"').slice(1)) {
    const ds = (chunk.match(/^[^>]*data-s="([^"]*)"/) || [])[1] || '';
    const name = (chunk.match(/<span class="card-h">([^<]*)<\/span>/) || [])[1] || '';
    if (ds.includes('لسه مفيش درس على الموقع') && name) missing.push({ name, kind: 'قسم' });
  }
  // السطور اللي مكتوب عليها «مش موجود» (دروس ناقصة جوّه الأقسام)
  for (const mm of html.matchAll(/<[a-z]+ class="empty[^"]*"[^>]*data-s="([^"]*)"/g)) {
    const ds = mm[1];
    if (ds.includes('مش موجود')) missing.push({ name: ds.replace(/\s*مش موجود\s*$/, '').trim(), kind: 'درس' });
  }

  // التطبيقات: اسم، آخر كوميت، الحجم، وقابلية التثبيت
  const names = cardIndex(html);
  let apps = [];
  try {
    apps = fs
      .readdirSync(p('apps'), { withFileTypes: true })
      .filter((x) => x.isDirectory() && !x.name.startsWith('.'))
      .map((x) => {
        const rel = 'apps/' + x.name;
        const dir = p(rel);
        return {
          dir: x.name,
          name: manifestName(path.join(dir, 'manifest.webmanifest')) || names.get('/' + rel + '/') || x.name,
          modified: gitDate(root, rel),
          bytes: dirSize(dir),
          installable: fs.existsSync(path.join(dir, 'manifest.webmanifest')) && fs.existsSync(path.join(dir, 'sw.js')),
        };
      })
      .sort((a, b) => a.dir.localeCompare(b.dir));
  } catch {
    apps = [];
  }

  const status = {
    generated_at: cairo(now).iso,
    timezone: TZ,
    days,
    site: {
      last: lastCheck
        ? {
            at: lastCheck.at, ok: !!lastCheck.ok,
            errors: lastCheck.errors | 0, warnings: lastCheck.warnings | 0,
            cards: lastCheck.cards | 0, links: lastCheck.links | 0,
            broken: normBroken(lastCheck.broken),
          }
        : null,
      days: siteDays,
      cards: lastCheck ? lastCheck.cards | 0 : null,
      checks_total: checks.length,
    },
    work: {
      today: { date: today, count: todayEntries.length, entries: todayEntries },
      days: workDays,
      week_total: workDays.reduce((a, d) => a + d.count, 0),
      lessons: countDirs(p('lessons')),
      apps,
      missing_sections: missing.filter((m) => m.kind === 'قسم').map((m) => m.name),
      missing_lessons: missing.filter((m) => m.kind === 'درس').map((m) => m.name),
    },
    backup: {
      last: lastBackup ? { date: dayOf(lastBackup.at), at: lastBackup.at, ok: !!lastBackup.ok, where: lastBackup.where || '', size: lastBackup.size || '', note: lastBackup.note || '' } : null,
      last_ok: lastOkBackup ? { date: dayOf(lastOkBackup.at), at: lastOkBackup.at, where: lastOkBackup.where || '', size: lastOkBackup.size || '' } : null,
      days: backupDays,
      ok_days: backupDays.filter((d) => d.ok).length,
    },
  };

  fs.mkdirSync(p('reports'), { recursive: true });
  fs.writeFileSync(p('reports/status.json'), JSON.stringify(status, null, 2) + '\n', 'utf8');
  return status;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const s = buildStatus(process.cwd());
  const bad = [s.site.last && !s.site.last.ok, s.backup.last && (!s.backup.last.ok || s.backup.last.date !== s.days[0])].filter(Boolean).length;
  console.log(
    `status.json: آخر فحص ${s.site.last ? s.site.last.at : 'مفيش'} · آخر نسخة ${s.backup.last ? s.backup.last.at : 'مفيش'} · ${s.work.today.count} تعديل النهارده · ${bad} حاجة محتاجة وقفة`
  );
}
