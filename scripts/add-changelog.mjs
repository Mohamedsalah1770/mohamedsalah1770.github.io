#!/usr/bin/env node
/*
  scripts/add-changelog.mjs
  -------------------------
  بيضيف تحديث جديد للسجل في changelog.json (أحدث الأول) وبيعيد بناء الرئيسية.

  التشغيل:
    node scripts/add-changelog.mjs "شيلت كارت ميت من قسم الأدوات"
    node scripts/add-changelog.mjs "صفحة جديدة للبنود" --kind إضافة
    node scripts/add-changelog.mjs "تصليح في درس ٤" --kind إصلاح --date 2026-12-10

  --kind  إضافة (افتراضي) أو إصلاح أو تنظيم
  --date  yyyy-mm-dd (افتراضي: النهارده بتوقيت القاهرة)
  --time  HH:MM بتوقيت القاهرة 24 ساعة (افتراضي: الوقت الحالي) — لو مش مربوط بكوميت اكتب --time none
*/
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const KINDS = ['إضافة', 'إصلاح', 'تنظيم'];
const argv = process.argv.slice(2);

let text = '';
let kind = 'إضافة';
let date = '';
let time = '';
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--kind') kind = argv[++i];
  else if (a === '--date') date = argv[++i];
  else if (a === '--time') time = argv[++i];
  else if (!a.startsWith('--') && !text) text = a;
}

if (!text) {
  console.error('اكتب نص التحديث: node scripts/add-changelog.mjs "النص" [--kind إضافة|إصلاح|تنظيم] [--date yyyy-mm-dd]');
  process.exit(1);
}
if (!KINDS.includes(kind)) {
  console.error(`--kind لازم يكون واحد من: ${KINDS.join(' · ')}`);
  process.exit(1);
}
if (!date) {
  date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(new Date());
}
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
  console.error('--date لازم يكون بالشكل yyyy-mm-dd');
  process.exit(1);
}
if (time === 'none') time = '';
else if (!time) {
  time = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}
if (time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
  console.error('--time لازم يكون HH:MM (24 ساعة) أو none');
  process.exit(1);
}

const file = path.join(ROOT, 'changelog.json');
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const entry = { date, kind, ar: text };
if (time) entry.time = time;
data.entries = [entry, ...(data.entries || [])];
fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8');
console.log(`اتضاف: ${date}${time ? ' ' + time : ''} · ${kind} · ${text}`);

execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'build-changelog.mjs')], { cwd: ROOT, stdio: 'inherit' });
