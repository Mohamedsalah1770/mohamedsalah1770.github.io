#!/usr/bin/env node
/*
  scripts/build-changelog.mjs
  ---------------------------
  بيبني قسم «آخر التحديثات» في index.html من ملف changelog.json.
  السجل كله في مكان واحد (changelog.json) — أحدث الأول — والسكربت ده هو اللي بيرسمه.

  التشغيل:  node scripts/build-changelog.mjs
  (بتشغيل node scripts/add-changelog.mjs "نص" بيتضاف تحديث جديد ويتنادى السكربت ده لوحده)
*/
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const AR_D = '٠١٢٣٤٥٦٧٨٩';
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const KIND = { 'إضافة': 'pill-teal', 'إصلاح': 'pill-blue', 'تنظيم': 'pill-purple' };

const ar = (s) => String(s).replace(/[0-9]/g, (d) => AR_D[+d]);
const esc = (t) =>
  String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function dateAr(iso) {
  const [y, m, d] = String(iso).split('-').map(Number);
  return `${ar(d)} ${MONTHS[m - 1]} ${ar(y)}`;
}

function item(e) {
  const kind = KIND[e.kind] || 'pill-teal';
  const when = dateAr(e.date);
  const ds = `${e.ar} ${e.kind} ${when}`;
  return (
    `<div class="item chg" data-s="${esc(ds)}"><span class="card-top"><span class="pill ${kind}">${esc(e.kind)}</span>` +
    `<span class="sz num">${when}</span></span><span class="card-h">${esc(e.ar)}</span></div>`
  );
}

const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'changelog.json'), 'utf8'));
const entries = [...(data.entries || [])].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
const html = entries.map(item).join('\n');

const p = path.join(ROOT, 'index.html');
let s = fs.readFileSync(p, 'utf8');
const re = /(<!--CHANGELOG:START-->)[\s\S]*?(<!--CHANGELOG:END-->)/;
if (!re.test(s)) {
  console.error('مفيش علامات CHANGELOG:START/END في index.html');
  process.exit(1);
}
s = s.replace(re, `$1\n${html}\n$2`);
s = s.replace(
  /(<a class="tab" href="#updates">[\s\S]*?<span class="n">)[^<]*(<\/span>)/,
  `$1${ar(entries.length)}$2`
);
fs.writeFileSync(p, s, 'utf8');
console.log(`changelog: ${entries.length} تحديث — الرئيسية اتحدّثت`);
