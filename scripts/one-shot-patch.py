#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
one-shot: بيركّب تاب «جوه الدروس والتطبيقات» على الموقع.

المشكلة اللي بيحلها: صفحة رفع الملفات على GitHub بتحفظ الملفات بأسماء غلط
(زي 25-index.html)، فبنكتب الملفات هنا بنفسها ونعدّل الموجود منها.
بيتشغّل مرة واحدة من .github/workflows/one-shot-patch.yml وبعدها بيتشال.

ملحوظة: كل الكتابة هنا بتتحقق قبل ما تحصل — لو أي علامة في الصفحة مش موجودة،
السكربت بيقف بخطأ والوركفلو بيفشل من غير ما يعمل commit.
"""
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def path(p):
    return os.path.join(ROOT, p)

def rd(p):
    with open(path(p), encoding='utf-8') as f:
        return f.read()

def wr(p, s):
    full = path(p)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, 'w', encoding='utf-8') as f:
        f.write(s)
    print('wrote', p, len(s))

def sub1(s, old, new, label):
    n = s.count(old)
    if n != 1:
        sys.exit('FAIL %s: لقيت %d مطابقة بدل ١' % (label, n))
    return s.replace(old, new)

NEW = {}
NEW = {
 "scripts/build-content-updates.mjs": "#!/usr/bin/env node\n/*\n  scripts/build-content-updates.mjs\n  ---------------------------------\n  بيبني content-updates.json — تاب «جوه الدروس والتطبيقات» في الرئيسية.\n\n  لكل درس (lessons/<رقم>/index.html) وكل تطبيق (apps/<اسم>/index.html):\n    - آخر تعديل: التاريخ والساعة بتوقيت القاهرة، من تاريخ git الحقيقي للمسار نفسه\n    - سطر واحد: عنوان الكوميت اللي عدّل المسار ده (يعني «اتعمل فيه إيه»)\n    - لو آخر كوميت كان تعديل على الموقع كله (لمس ٥ صفحات محتوى أو أكتر)\n      بيتعلّم كده، عشان يبان إن ده مش تعديل خاص بالصفحة لوحدها\n    - عدد التعديلات على المسار\n\n  مفيش تاريخ ولا كلام مكتوب بإيد — كله من git. عشان كده الملف ده بيتولّد،\n  ومحدش بيعدّله. اللي عايز يغيّر السطر اللي بيظهر: يكتب عنوان كوميت واضح بالعربي.\n\n  التشغيل:  node scripts/build-content-updates.mjs\n  في GitHub Actions بيشتغل لوحده على كل push (شوف .github/workflows/content-updates.yml)،\n  وبعده node scripts/check-content-updates.mjs بيتأكد إن مفيش درس ولا تطبيق ناقص\n  وإن البيانات مش أقدم من المحتوى اللي بتوصفه.\n*/\n\nimport fs from 'node:fs';\nimport path from 'node:path';\nimport { execSync } from 'node:child_process';\nimport { fileURLToPath } from 'node:url';\n\nconst ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');\nconst OUT = path.join(ROOT, 'content-updates.json');\nconst WINDOW = 400; // آخر كام كوميت نقرأهم عشان نلاقي آخر تعديل خاص بكل صفحة\nconst WIDE_MIN = 5; // كوميت لمس كام صفحة محتوى يبقى «تعديل على الموقع كله»\n\n// لوحة الرئيسية هي مصدر الأسماء العربية — نفس اللي بيتعرض في الكروت\nconst strip = (s) =>\n  String(s || '')\n    .replace(/<[^>]+>/g, '')\n    .replace(/&amp;/g, '&')\n    .replace(/&lt;/g, '<')\n    .replace(/&gt;/g, '>')\n    .replace(/&quot;/g, '\"')\n    .replace(/&#x27;|&#39;/g, \"'\")\n    .replace(/&nbsp;/g, ' ')\n    .replace(/\\s+/g, ' ')\n    .trim();\n\nfunction git(args) {\n  try {\n    return execSync(`git ${args}`, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });\n  } catch {\n    return '';\n  }\n}\n\n// ---------------------------------------------------------------- الأسماء\n\nfunction cardNames() {\n  const map = new Map();\n  let html = '';\n  try {\n    html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');\n  } catch {\n    return map;\n  }\n  const re = /<a class=\"card item\" href=\"([^\"]+)\"[^>]*>([\\s\\S]*?)<\\/a>/g;\n  let m;\n  while ((m = re.exec(html))) {\n    const href = m[1];\n    const body = m[2];\n    if (map.has(href)) continue;\n    const name = strip((body.match(/class=\"card-h\">([\\s\\S]*?)<\\/span>/) || [])[1]);\n    const en = strip((body.match(/class=\"card-en\">([\\s\\S]*?)<\\/span>/) || [])[1]);\n    if (name) map.set(href, { name, en });\n  }\n  return map;\n}\n\n// ---------------------------------------------------------------- المسارات\n\nfunction contentDirs() {\n  const out = [];\n  for (const top of ['lessons', 'apps']) {\n    const base = path.join(ROOT, top);\n    if (!fs.existsSync(base)) continue;\n    for (const e of fs.readdirSync(base, { withFileTypes: true })) {\n      if (!e.isDirectory()) continue;\n      if (!fs.existsSync(path.join(base, e.name, 'index.html'))) continue;\n      out.push({ kind: top === 'lessons' ? 'lesson' : 'app', path: `${top}/${e.name}`, href: `/${top}/${e.name}/` });\n    }\n  }\n  return out;\n}\n\nfunction orderDirs(dirs) {\n  const num = (p) => {\n    const m = p.match(/^lessons\\/(\\d+)$/);\n    return m ? +m[1] : Infinity;\n  };\n  const lessons = dirs.filter((d) => d.kind === 'lesson').sort((a, b) => {\n    const an = num(a.path);\n    const bn = num(b.path);\n    if (an !== bn) return an - bn;\n    return a.path.localeCompare(b.path);\n  });\n  return [...lessons, ...dirs.filter((d) => d.kind === 'app')];\n}\n\n// ---------------------------------------------------------------- توقيت القاهرة\n\nconst CAIRO = new Intl.DateTimeFormat('en-GB', {\n  timeZone: 'Africa/Cairo',\n  year: 'numeric',\n  month: '2-digit',\n  day: '2-digit',\n  hour: '2-digit',\n  minute: '2-digit',\n  hourCycle: 'h23',\n});\n\nfunction cairo(d) {\n  const p = {};\n  for (const { type, value } of CAIRO.formatToParts(d)) p[type] = value;\n  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };\n}\n\n// ---------------------------------------------------------------- تاريخ git\n\n// عنوان الكوميت زي ما هو، من غير بادئة المسار اللاتيني («apps: » / «lessons/03: »)\nfunction cleanLine(msg) {\n  return String(msg || '')\n    .replace(/^[A-Za-z][\\w./-]*\\s*:\\s*/, '')\n    .replace(/\\s+/g, ' ')\n    .trim();\n}\n\n// كل الكوميتات الأخيرة مع الملفات اللي اتغيرت — نداء git واحد\nfunction recentCommits() {\n  const raw = git(`log -${WINDOW} --date=iso-strict --format=%x01%H%x09%cd%x09%s --name-only`);\n  const out = [];\n  for (const chunk of raw.split('\\u0001').slice(1)) {\n    const lines = chunk.split('\\n').filter((l) => l.trim() !== '');\n    if (!lines.length) continue;\n    const [sha, when, ...rest] = lines[0].split('\\t');\n    out.push({ sha, when, msg: rest.join('\\t'), files: lines.slice(1) });\n  }\n  return out;\n}\n\nfunction touchedPaths(files, paths) {\n  const hit = new Set();\n  for (const f of files) {\n    for (const p of paths) if (f === `${p}/index.html` || f.startsWith(`${p}/`)) hit.add(p);\n  }\n  return hit;\n}\n\n// ---------------------------------------------------------------- البناء\n\nconst names = cardNames();\nconst dirs = orderDirs(contentDirs());\nconst paths = dirs.map((d) => d.path);\nconst commits = recentCommits();\n\nconst items = [];\nfor (const d of dirs) {\n  const touching = [];\n  for (const c of commits) {\n    const hit = touchedPaths(c.files, paths);\n    if (hit.has(d.path)) touching.push({ ...c, pages: hit.size });\n  }\n  if (!touching.length) continue; // لسه مفيش تاريخ — الفحص بيرصد الحالة دي\n  const last = touching[0];\n  const count = +(git(`rev-list --count HEAD -- \"${d.path}\"`).trim() || 0);\n  const info = names.get(d.href) || {};\n  const lp = cairo(new Date(last.when));\n\n  items.push({\n    href: d.href,\n    path: d.path,\n    kind: d.kind,\n    name: info.name || d.path,\n    en: info.en || '',\n    at: last.when,\n    date: lp.date,\n    time: lp.time,\n    line: cleanLine(last.msg),\n    sha: last.sha.slice(0, 7),\n    commits: count,\n    wide: last.pages >= WIDE_MIN,\n    touched: last.pages,\n  });\n}\n\nconst gen = cairo(new Date());\n\nconst out = {\n  note: 'تاب «جوه الدروس والتطبيقات» — آخر تعديل واتعمل فيه إيه، من تاريخ git الحقيقي لكل مسار. الملف ده بيتولّد بـ scripts/build-content-updates.mjs؛ متعدّلوش بإيد.',\n  generated_at: new Date().toISOString(),\n  generated_cairo: gen,\n  head: git('rev-parse --short HEAD').trim(),\n  count: items.length,\n  items,\n};\n\nfs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\\n', 'utf8');\nconst lessons = items.filter((i) => i.kind === 'lesson').length;\nconst apps = items.filter((i) => i.kind === 'app').length;\nconsole.log(`content-updates.json: ${items.length} عنصر (${lessons} درس · ${apps} تطبيق) · HEAD ${out.head}`);\n",
 "scripts/check-content-updates.mjs": "#!/usr/bin/env node\n/*\n  scripts/check-content-updates.mjs\n  ---------------------------------\n  فحص تاب «جوه الدروس والتطبيقات» قبل النشر: بيتأكد إن البيانات في\n  content-updates.json مطابقة للمحتوى اللي بتوصفه، عشان التاب ما يبقاش قديم في الهدوء.\n\n  بيفشل (exit 1) لو:\n    - درس أو تطبيق موجود في الريبو ومش ليه سطر في الملف\n    - سطر في الملف بيشاور على مسار مش موجود\n    - وقت آخر تعديل في الملف أقدم من آخر كوميت حقيقي على المسار (يعني البيانات قديمة)\n    - الملف مش JSON سليم، أو من غير generated_at، أو الأعداد مش مطابقة\n\n  وبيطلّع تحذير (من غير فشل) لو سطر عنوانه مش عربي — السطر بيظهر للمستخدم زي ما هو.\n\n  التشغيل:  node scripts/check-content-updates.mjs\n  وكمان بيتنادى من scripts/check-site.mjs.\n*/\n\nimport fs from 'node:fs';\nimport path from 'node:path';\nimport { execSync } from 'node:child_process';\nimport { fileURLToPath } from 'node:url';\n\nfunction git(root, args) {\n  try {\n    return execSync(`git ${args}`, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();\n  } catch {\n    return '';\n  }\n}\n\nexport function checkContentUpdates(root) {\n  const problems = [];\n  const add = (sev, where, msg) => problems.push({ test: 'B6', sev, where, msg });\n  const file = path.join(root, 'content-updates.json');\n\n  let data = null;\n  try {\n    data = JSON.parse(fs.readFileSync(file, 'utf8'));\n  } catch {\n    add('error', 'content-updates.json', 'الملف مش موجود أو مش JSON سليم — شغّل node scripts/build-content-updates.mjs');\n    return problems;\n  }\n\n  if (!data.generated_at || isNaN(Date.parse(data.generated_at))) {\n    add('error', 'content-updates.json', 'مفيش وقت توليد صحيح (generated_at)');\n  }\n\n  const items = Array.isArray(data.items) ? data.items : [];\n  if (!items.length) {\n    add('error', 'content-updates.json', 'مفيش أي عنصر في الملف');\n    return problems;\n  }\n\n  // المسارات اللي المفروض يكون ليها سطر: كل فولدر فيه index.html جوه lessons/ و apps/\n  const want = [];\n  for (const top of ['lessons', 'apps']) {\n    const base = path.join(root, top);\n    if (!fs.existsSync(base)) continue;\n    for (const e of fs.readdirSync(base, { withFileTypes: true })) {\n      if (!e.isDirectory()) continue;\n      if (fs.existsSync(path.join(base, e.name, 'index.html'))) want.push(`${top}/${e.name}`);\n    }\n  }\n\n  const byPath = new Map();\n  for (const it of items) {\n    if (!it || !it.path) {\n      add('error', 'content-updates.json', 'عنصر من غير مسار');\n      continue;\n    }\n    byPath.set(it.path, it);\n    if (!fs.existsSync(path.join(root, it.path))) {\n      add('error', 'content-updates.json', `سطر بيشاور على مسار مش موجود: ${it.path}`);\n    }\n    if (!it.at || isNaN(Date.parse(it.at))) {\n      add('error', 'content-updates.json', `وقت آخر تعديل مش صحيح: ${it.path}`);\n    }\n    if (!it.line) add('error', 'content-updates.json', `سطر «اتعمل فيه إيه» فاضي: ${it.path}`);\n    if (it.line && !/[\\u0600-\\u06FF]/.test(it.line)) {\n      add('warn', 'content-updates.json', `عنوان الكوميت مش عربي فهيظهر إنجليزي في التاب: ${it.path} — ${it.line}`);\n    }\n  }\n\n  // ١) كل درس وكل تطبيق ليه سطر\n  for (const p of want) {\n    if (!byPath.has(p)) add('error', 'content-updates.json', `درس/تطبيق مالوش سطر في التاب: ${p}`);\n  }\n\n  // ٢) البيانات مش أقدم من المحتوى\n  for (const p of want) {\n    const it = byPath.get(p);\n    if (!it || !it.at) continue;\n    const last = git(root, `log -1 --date=iso-strict --format=%cd -- \"${p}\"`);\n    if (!last) continue;\n    const a = Date.parse(it.at);\n    const b = Date.parse(last);\n    if (isNaN(a) || isNaN(b)) continue;\n    if (a < b) {\n      add(\n        'error',\n        'content-updates.json',\n        `التاب قديم عن المحتوى: ${p} اتغيّر ${last} والملف بيقول ${it.at} — شغّل node scripts/build-content-updates.mjs`\n      );\n    }\n  }\n\n  // ٣) الأعداد\n  if (+data.count !== items.length) {\n    add('error', 'content-updates.json', `count في الملف (${data.count}) مش قد عدد العناصر (${items.length})`);\n  }\n  if (items.length !== want.length) {\n    add('error', 'content-updates.json', `عدد العناصر (${items.length}) مش قد عدد الدروس والتطبيقات في الريبو (${want.length})`);\n  }\n\n  return problems;\n}\n\n// تشغيل مباشر\nif (process.argv[1] && import.meta.url === `file://${path.resolve(process.argv[1])}`) {\n  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');\n  const problems = checkContentUpdates(root);\n  const errs = problems.filter((p) => p.sev === 'error');\n  const warns = problems.filter((p) => p.sev === 'warn');\n  for (const p of problems) console.log(`- [${p.sev}] ${p.where}: ${p.msg}`);\n  console.log(`content-updates: ${errs.length} خطأ · ${warns.length} تحذير`);\n  process.exit(errs.length ? 1 : 0);\n}\n",
 ".github/workflows/content-updates.yml": "name: content-updates\n\n# بيولّد content-updates.json — تاب «جوه الدروس والتطبيقات» — من تاريخ git نفسه على كل push،\n# وبعده بيفحص إن كل درس وكل تطبيق ليه سطر، وإن وقت آخر تعديل مش أقدم من المحتوى اللي بيوصفه.\n# عشان كده التاب ما يقدرش يبقى قديم في الهدوء: يا إما بيتولّد صح، يا إما الشغلانة بتبقى حمرا.\n\non:\n  push:\n    branches: [main]\n    paths-ignore:\n      - 'content-updates.json'   # الـ commit بتاع التوليد نفسه ما يشغّلش الشغلانة تاني\n\npermissions:\n  contents: write\n\nconcurrency:\n  group: content-updates\n  cancel-in-progress: true\n\njobs:\n  regen:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n        with:\n          fetch-depth: 0        # التاريخ كامل — كل التواريخ والأسطر بتتقرا منه\n\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n\n      - name: Regenerate content-updates.json\n        run: node scripts/build-content-updates.mjs\n\n      - name: Check every lesson and app has an entry and the data is not older than the content\n        run: node scripts/check-content-updates.mjs\n\n      - name: Commit if changed\n        run: |\n          if git diff --quiet -- content-updates.json; then\n            echo \"content-updates.json up to date\"\n            exit 0\n          fi\n          git config user.name \"content-updates-bot\"\n          git config user.email \"41898282+github-actions[bot]@users.noreply.github.com\"\n          git add content-updates.json\n          git commit -m \"content-updates: regenerate (auto)\"\n          # ممكن يكون فيه workflow تاني بيـ push في نفس اللحظة — بنجرّب تاني بدل ما الشغلانة تفشل\n          for i in 1 2 3; do\n            if git push; then exit 0; fi\n            sleep 5\n            git pull --rebase --autostash origin main\n          done\n          exit 1\n"
}
CU_SCRIPT = "<script>\n(function(){\n  var box=document.getElementById('cu-list');\n  if(!box) return;\n  var MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];\n  var ARD='٠١٢٣٤٥٦٧٨٩', FRESH=7;\n  function ar(n){return String(n).replace(/[0-9]/g,function(x){return ARD[+x];});}\n  function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;');}\n  function dateAr(iso){var q=String(iso).split('-');if(q.length<3)return String(iso);return ar(+q[2])+' '+MONTHS[+q[1]-1]+' '+ar(q[0]);}\n  function timeAr(t){if(!t)return '';var q=String(t).split(':'),H=+q[0],M=+q[1];if(isNaN(H)||isNaN(M))return '';\n    var h12=H%12===0?12:H%12, part=H<12?'صباحًا':H<13?'ظهرًا':H<18?'عصرًا':'مساءً';\n    return ar(h12)+':'+ar((M<10?'0':'')+M)+' '+part;}\n  function daysSince(iso){var t=Date.parse(iso);if(isNaN(t))return Infinity;return (Date.now()-t)/86400000;}\n  function head(t){return '<div class=\"item rep rep-h\" data-s=\"'+esc(t)+'\">'+esc(t)+'</div>';}\n  function row(it){\n    var when=dateAr(it.date)+(it.time?' · '+timeAr(it.time):'');\n    var fresh=daysSince(it.at)<=FRESH;\n    var st=fresh?'<span class=\"pill pill-teal\">بيتحدّث</span>':'<span class=\"pill pill-mut\">ثابت</span>';\n    var wide=it.wide?'<span class=\"pill pill-mut\">تعديل على الموقع كله</span>':'';\n    return '<div class=\"item rep cu\" data-s=\"'+esc(it.name+' '+it.line+' '+(fresh?'بيتحدّث':'ثابت')+' '+when)+'\">'\n      +'<span class=\"dot '+(fresh?'dot-teal':'dot-mut')+'\"></span>'\n      +'<span class=\"rt\"><b>'+esc(it.name)+'</b> — <bdi>'+esc(it.line)+'</bdi> '+st+wide+'</span>'\n      +'<span class=\"sz\">'+when+'</span></div>';\n  }\n  function fail(){\n    box.innerHTML='<div class=\"item rep\" data-s=\"التحديثات مش راضية تتحمّل\"><span class=\"dot dot-bad\"></span><span class=\"rt\">التحديثات مش راضية تتحمّل — افتح الصفحة تاني.</span></div>';\n  }\n  function draw(d){\n    var items=(d&&d.items)||[];\n    if(!items.length) return false;\n    var out=[], L=items.filter(function(x){return x.kind==='lesson';}), A=items.filter(function(x){return x.kind==='app';});\n    if(L.length){out.push(head('الدروس'));L.forEach(function(x){out.push(row(x));});}\n    if(A.length){out.push(head('التطبيقات'));A.forEach(function(x){out.push(row(x));});}\n    box.innerHTML=out.join('');\n    var n=document.getElementById('cu-n-tab'); if(n) n.textContent=ar(items.length);\n    var note=document.getElementById('cu-note'), g=d.generated_cairo;\n    if(note&&g) note.textContent='كل سطر متولّد من تاريخ git للمسار نفسه — مفيش تاريخ ولا كلام مكتوب بإيد. آخر توليد للبيانات: '+dateAr(g.date)+(g.time?' · '+timeAr(g.time):'')+' بتوقيت القاهرة.';\n    var q=document.getElementById('q');\n    if(q&&q.value) q.dispatchEvent(new Event('input'));\n    return true;\n  }\n  fetch('/content-updates.json',{cache:'no-store'})\n    .then(function(r){return r.ok?r.json():null;})\n    .then(function(d){ if(!draw(d)) fail(); })\n    .catch(fail);\n})();\n</script>\n"

# ------------------------------------------------------------------ ملفات جديدة
for p, s in NEW.items():
    wr(p, s)

# ------------------------------------------------------------------ index.html
s = rd('index.html')
if 'id="cu-list"' not in s:
    css_old = ".none{margin:10px 2px;color:var(--mut);font-size:12.5px}"
    css_new = (css_old + "\n"
               ".cu .rt{font-weight:400;color:#dfe8f4}\n"
               ".cu .rt b{font-weight:800;color:#fff}\n"
               ".cu-note{margin:12px 2px 0;color:var(--mut);font-size:12px;line-height:1.7}")
    s = sub1(s, css_old, css_new, 'css')

    old_head = ('    <p class="sec-sub">كل اللي اتغير على الموقع — أحدث الأول. السجل كله في ملف واحد (changelog.json) وبيتحدّث مع كل تعديل.</p>\n'
                '    <div class="cards" id="changelog-list">')
    new_head = ('    <p class="sec-sub">تابعين: «جوه الدروس والتطبيقات» — آخر تعديل في كل درس وكل تطبيق، واتعمل فيه إيه؛ و«كل الموقع» — سجل كل التعديلات. أحدث الأول، والتواريخ من تاريخ الريبو نفسه.</p>\n'
                '    <div class="subs">\n'
                '      <button class="sub-pill is-on" type="button" data-sub="content-upd" aria-selected="true">جوه الدروس والتطبيقات <span class="n" id="cu-n-tab">٠</span></button>\n'
                '      <button class="sub-pill" type="button" data-sub="site-upd" aria-selected="false">كل الموقع <span class="n" id="chg-n-tab">٣٥</span></button>\n'
                '    </div>\n'
                '    <div class="subpanel" data-sub="content-upd">\n'
                '      <div class="reps" id="cu-list">\n'
                '        <div class="item rep" data-s="بيانات التحديثات بتتحمّل"><span class="dot dot-mut"></span><span class="rt">بيتجمّع من الريبو…</span></div>\n'
                '      </div>\n'
                '      <p class="cu-note" id="cu-note">كل سطر متولّد من تاريخ git للمسار نفسه — مفيش تاريخ ولا كلام مكتوب بإيد.</p>\n'
                '    </div>\n'
                '    <div class="subpanel" data-sub="site-upd" hidden>\n'
                '    <div class="cards" id="changelog-list">')
    s = sub1(s, old_head, new_head, 'section head')

    old_tail = '<!--CHANGELOG:END-->\n    </div>\n    <p class="none" hidden>مفيش نتيجة في القسم ده.</p>\n  </section>'
    new_tail = '<!--CHANGELOG:END-->\n    </div>\n    </div>\n    <p class="none" hidden>مفيش نتيجة في القسم ده.</p>\n  </section>'
    s = sub1(s, old_tail, new_tail, 'section tail')

    old_js = ('var n=document.querySelector(\'.tab[href="#updates"] .n\');\n'
              '    if(n) n.textContent=ar(list.length);')
    new_js = (old_js + '\n'
              '    var n2=document.getElementById(\'chg-n-tab\');\n'
              '    if(n2) n2.textContent=ar(list.length);')
    s = sub1(s, old_js, new_js, 'changelog js')

    anchor = "<script>\n(function(){\n  var hBox=document.getElementById('rep-health')"
    block = CU_SCRIPT
    s = sub1(s, anchor, block + '\n\n' + anchor, 'cu script')
    wr('index.html', s)
else:
    print('index.html: متعمل قبل كده — اتخطى')

# ------------------------------------------------------------------ sw.js
s = rd('sw.js')
if '/content-updates.json' not in s:
    s = sub1(s, "const CACHE = 'salah-hub-v4';", "const CACHE = 'salah-hub-v5';", 'sw cache')
    s = sub1(s, "  '/changelog.json',", "  '/changelog.json',\n  '/content-updates.json',", 'sw shell')
    s = sub1(s, "    u.pathname === '/changelog.json' ||",
             "    u.pathname === '/changelog.json' ||\n    u.pathname === '/content-updates.json' ||", 'sw isData')
    wr('sw.js', s)
else:
    print('sw.js: متعمل قبل كده — اتخطى')

# ------------------------------------------------------------------ build-changelog.mjs
s = rd('scripts/build-changelog.mjs')
if 'chg-n-tab' not in s:
    old = ("s = s.replace(\n"
           "  /(<a class=\"tab\" href=\"#updates\">[\\s\\S]*?<span class=\"n\">)[^<]*(<\\/span>)/,\n"
           "  `$1${ar(entries.length)}$2`\n"
           ");")
    new = old + "\ns = s.replace(/(<span class=\"n\" id=\"chg-n-tab\">)[^<]*(<\\/span>)/, `$1${ar(entries.length)}$2`);"
    s = sub1(s, old, new, 'build-changelog')
    wr('scripts/build-changelog.mjs', s)
else:
    print('build-changelog.mjs: متعمل قبل كده — اتخطى')

# ------------------------------------------------------------------ check-site.mjs
s = rd('scripts/check-site.mjs')
if 'checkContentUpdates' not in s:
    s = sub1(s, "import { buildStatus, cairo } from './build-status.mjs';",
             "import { buildStatus, cairo } from './build-status.mjs';\n"
             "import { checkContentUpdates } from './check-content-updates.mjs';", 'check-site import')
    add = ("// ---------- 8) تاب «جوه الدروس والتطبيقات»: كل درس وتطبيق ليه سطر، والبيانات مش أقدم من المحتوى ----------\n"
           "if (!html.includes('data-sub=\"content-upd\"')) add('B6', 'error', 'index.html', 'تاب «جوه الدروس والتطبيقات» مش موجود في تاب آخر التحديثات');\n"
           "if (!html.includes('/content-updates.json')) add('B6', 'error', 'index.html', 'الصفحة مش بتقرا content-updates.json');\n"
           "if (!html.includes('id=\"cu-list\"')) add('B6', 'error', 'index.html', 'مفيش مكان بيتعرض فيه تحديثات المحتوى (cu-list)');\n"
           "for (const pr of checkContentUpdates(root)) add(pr.test, pr.sev, pr.where, pr.msg);\n\n")
    s = sub1(s, "// ---------- report ----------", add + "// ---------- report ----------", 'check-site section')
    wr('scripts/check-site.mjs', s)
else:
    print('check-site.mjs: متعمل قبل كده — اتخطى')

# ------------------------------------------------------------------ تنظيف ملفات الرفع الغلط
for junk in ('13-zz-test.txt', '17-content-updates.json', '19-sw.js', '25-index.html'):
    full = path(junk)
    if os.path.exists(full):
        os.remove(full)
        print('removed', junk)

print('done')
