#!/usr/bin/env node
/*
  scripts/add-backup.mjs
  ----------------------
  بيسجّل نتيجة النسخة الاحتياطية اليومية في reports/backups.json وبيعيد بناء reports/status.json.
  النسخة اليومية بتتكتب مرة واحدة لكل يوم — لو اشتغلت تاني في نفس اليوم بتحدّث نفس السطر مش بتضيف سطر جديد.

  التشغيل:
    node scripts/add-backup.mjs --where "درايف › نسخ احتياطية › Salah Psych — نسخ الموقع › 2026-12-10.zip" --size "12.4 MB"
    node scripts/add-backup.mjs --fail --note "الرفع على درايف فشل"
    node scripts/add-backup.mjs --where "..." --size "..." --at 2026-12-10T03:05:00+02:00

  --where  مكان النسخة (فولدر/فايل على درايف)   --size  حجم الملف
  --fail   معناها النسخة ما اتعملتش (أحمر على طول في التاب)
  --note   سبب الفشل أو أي ملاحظة
  --at     وقت النسخة (افتراضي: دلوقتي بتوقيت القاهرة)
*/
import fs from 'node:fs';
import path from 'node:path';
import { buildStatus, cairo } from './build-status.mjs';

const ROOT = process.cwd();
const argv = process.argv.slice(2);
const arg = (name) => {
  const i = argv.indexOf(name);
  return i > -1 ? argv[i + 1] : '';
};
const has = (name) => argv.includes(name);

const file = path.join(ROOT, 'reports', 'backups.json');
const data = JSON.parse(fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '{"entries":[]}');
const entries = data.entries || [];

const at = arg('--at') || cairo(new Date()).iso;
if (isNaN(Date.parse(at))) {
  console.error('--at لازم يكون وقت صحيح بالشكل 2026-12-10T03:05:00+02:00');
  process.exit(1);
}
const ok = !has('--fail');
const where = arg('--where');
if (ok && !where) {
  console.error('اكتب مكان النسخة: --where "درايف › نسخ احتياطية › ..."');
  process.exit(1);
}

const entry = { at, ok, where: ok ? where : '', size: arg('--size'), note: arg('--note') };
if (!entry.size) delete entry.size;
if (!entry.note) delete entry.note;

// يوم واحد = سطر واحد
const day = cairo(new Date(at)).date;
const kept = entries.filter((e) => cairo(new Date(e.at)).date !== day);
kept.push(entry);
kept.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));

data.entries = kept.slice(0, 60);
data.note =
  'سجل النسخ الاحتياطية اليومية — أحدث الأول، سطر لكل يوم. بيتكتب من scripts/add-backup.mjs (مفيش كتابة بإيد).';
fs.mkdirSync(path.join(ROOT, 'reports'), { recursive: true });
fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8');

const s = buildStatus(ROOT);
console.log(
  `اتسجلت نسخة ${day}: ${ok ? 'تمام' : 'فاشلة'}${entry.where ? ' — ' + entry.where : ''}${entry.size ? ' · ' + entry.size : ''}`
);
console.log(
  `آخر ٧ أيام: ${s.backup.ok_days} من ${s.backup.days.length} · التاب اتحدّث (reports/status.json)`
);
