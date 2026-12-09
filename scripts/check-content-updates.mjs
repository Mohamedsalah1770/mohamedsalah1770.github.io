#!/usr/bin/env node
/*
  scripts/check-content-updates.mjs
  ---------------------------------
  فحص تاب «جوه الدروس والتطبيقات» قبل النشر: بيتأكد إن البيانات في
  content-updates.json مطابقة للمحتوى اللي بتوصفه، عشان التاب ما يبقاش قديم في الهدوء.

  بيفشل (exit 1) لو:
    - درس أو تطبيق موجود في الريبو ومش ليه سطر في الملف
    - سطر في الملف بيشاور على مسار مش موجود
    - وقت آخر تعديل في الملف أقدم من آخر كوميت حقيقي على المسار (يعني البيانات قديمة)
    - الملف مش JSON سليم، أو من غير generated_at، أو الأعداد مش مطابقة

  وبيطلّع تحذير (من غير فشل) لو سطر عنوانه مش عربي — السطر بيظهر للمستخدم زي ما هو.

  التشغيل:  node scripts/check-content-updates.mjs
  وكمان بيتنادى من scripts/check-site.mjs.
*/

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
/*
  scripts/check-content-updates.mjs
  ---------------------------------
  فحص تاب «جوه الدروس والتطبيقات» قبل النشر: بيتأكد إن البيانات في
  content-updates.json مطابقة للمحتوى اللي بتوصفه، عشان التاب ما يبقاش قديم في الهدوء.

  بيفشل (exit 1) لو:
    - درس أو تطبيق موجود في الريبو ومش ليه سطر في الملف
    - سطر في الملف بيشاور على مسار مش موجود
    - وقت آخر تعديل في الملف أقدم من آخر كوميت حقيقي على المسار (يعني البيانات قديمة)
    - الملف مش JSON سليم، أو من غير generated_at، أو الأعداد مش مطابقة

  وبيطلّع تحذير (من غير فشل) لو سطر عنوانه مش عربي — السطر بيظهر للمستخدم زي ما هو.

  التشغيل:  node scripts/check-content-updates.mjs
  وكمان بيتنادى من scripts/check-site.mjs.
*/

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

function git(root, args) {
  try {
    return execSync(`git ${args}`, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

export function checkContentUpdates(root) {
  const problems = [];
  const add = (sev, where, msg) => problems.push({ test: 'B6', sev, where, msg });
  const file = path.join(root, 'content-updates.json');

  let data = null;
  try {
    data = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    add('error', 'content-updates.json', 'الملف مش موجود أو مش JSON سليم — شغّل node scripts/build-content-updates.mjs');
    return problems;
  }

  if (!data.generated_at || isNaN(Date.parse(data.generated_at))) {
    add('error', 'content-updates.json', 'مفيش وقت توليد صحيح (generated_at)');
  }

  const items = Array.isArray(data.items) ? data.items : [];
  if (!items.length) {
    add('error', 'content-updates.json', 'مفيش أي عنصر في الملف');
    return problems;
  }

  // المسارات اللي المفروض يكون ليها سطر: كل فولدر فيه index.html جوه lessons/ و apps/
  const want = [];
  for (const top of ['lessons', 'apps']) {
    const base = path.join(root, top);
    if (!fs.existsSync(base)) continue;
    for (const e of fs.readdirSync(base, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      if (fs.existsSync(path.join(base, e.name, 'index.html'))) want.push(`${top}/${e.name}`);
    }
  }

  const byPath = new Map();
  for (const it of items) {
    if (!it || !it.path) {
      add('error', 'content-updates.json', 'عنصر من غير مسار');
      continue;
    }
    byPath.set(it.path, it);
    if (!fs.existsSync(path.join(root, it.path))) {
      add('error', 'content-updates.json', `سطر بيشاور على مسار مش موجود: ${it.path}`);
    }
    if (!it.at || isNaN(Date.parse(it.at))) {
      add('error', 'content-updates.json', `وقت آخر تعديل مش صحيح: ${it.path}`);
    }
    if (!it.line) add('error', 'content-updates.json', `سطر «اتعمل فيه إيه» فاضي: ${it.path}`);
    if (it.line && !/[\u0600-\u06FF]/.test(it.line)) {
      add('warn', 'content-updates.json', `عنوان الكوميت مش عربي فهيظهر إنجليزي في التاب: ${it.path} — ${it.line}`);
    }
  }

  // ١) كل درس وكل تطبيق ليه سطر
  for (const p of want) {
    if (!byPath.has(p)) add('error', 'content-updates.json', `درس/تطبيق مالوش سطر في التاب: ${p}`);
  }

  // ٢) البيانات مش أقدم من المحتوى
  for (const p of want) {
    const it = byPath.get(p);
    if (!it || !it.at) continue;
    // نفس قاعدة المولّد: آخر كوميت محتوى (جوه الصفحة أو صفحات الدروس/التطبيقات بس)،
    // ولو مفيش، آخر كوميت لمس المسار خالص
    const scan = git(root, 'log -400 --date=iso-strict --format=%x01%cd --name-only');
    let last = '';
    let lastAny = '';
    let ownWhen = '';
    let contentWhen = '';
    for (const chunk of scan.split('\u0001').slice(1)) {
      const lines = chunk.split('\n').filter((l) => l.trim() !== '');
      if (!lines.length) continue;
      const when = lines[0].trim();
      const files = lines.slice(1);
      if (!files.some((f) => f === `${p}/index.html` || f.startsWith(`${p}/`))) continue;
      if (!lastAny) lastAny = when;
      const own = files.every((f) => f === `${p}/index.html` || f.startsWith(`${p}/`));
      const cont = files.every((f) => /^(lessons|apps)\/[^/]+\//.test(f));
      if (own && !ownWhen) ownWhen = when;
      if (cont && !contentWhen) contentWhen = when;
    }
    last = ownWhen || contentWhen || lastAny;
    if (!last) continue;
    const a = Date.parse(it.at);
    const b = Date.parse(last);
    if (isNaN(a) || isNaN(b)) continue;
    if (a < b) {
      add(
        'error',
        'content-updates.json',
        `التاب قديم عن المحتوى: ${p} اتغيّر ${last} والملف بيقول ${it.at} — شغّل node scripts/build-content-updates.mjs`
      );
    }
  }

  // ٣) الأعداد
  if (+data.count !== items.length) {
    add('error', 'content-updates.json', `count في الملف (${data.count}) مش قد عدد العناصر (${items.length})`);
  }
  if (items.length !== want.length) {
    add('error', 'content-updates.json', `عدد العناصر (${items.length}) مش قد عدد الدروس والتطبيقات في الريبو (${want.length})`);
  }

  return problems;
}

// تشغيل مباشر
if (process.argv[1] && import.meta.url === `file://${path.resolve(process.argv[1])}`) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const problems = checkContentUpdates(root);
  const errs = problems.filter((p) => p.sev === 'error');
  const warns = problems.filter((p) => p.sev === 'warn');
  for (const p of problems) console.log(`- [${p.sev}] ${p.where}: ${p.msg}`);
  console.log(`content-updates: ${errs.length} خطأ · ${warns.length} تحذير`);
  process.exit(errs.length ? 1 : 0);
}
