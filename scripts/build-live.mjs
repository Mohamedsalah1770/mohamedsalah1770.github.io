#!/usr/bin/env node
/*
  scripts/build-live.mjs
  ----------------------
  بيولّد reports/live.json — البيانات اللي شريط «دلوقتي» فوق الصفحة بيقراها.

  ليه ملف محفوظ أصلًا؟ لأن الشريط بيسأل GitHub API من المتصفح من غير توكن،
  والحد ٦٠ طلب في الساعة لكل IP. فالملف ده هو اللي بيغطي: الكوميتات، العدّادات،
  آخر نسخة احتياطية، وآخر الشغلانات — والشريط بيسأل الـAPI سؤال واحد بس
  (في حاجة شغالة دلوقتي؟) عشان الشارة ما تبقاش كدّابة.

  المصادر (كلها حقيقية):
    git في الريبو نفسه   ← الكوميتات والعدّادات (fetch-depth: 0 في الشغلانة)
    GitHub Actions API   ← آخر الشغلانات (بيحتاج GITHUB_TOKEN، قراءة بس)
    content-updates-lines.json ← الأسطر العربية المكتوبة بإيد، مربوطة بالكوميت
    reports/backups.json ← آخر نسخة احتياطية

  التشغيل:  node scripts/build-live.mjs
  وبيتنادى من .github/workflows/content-updates.yml على كل push.
*/
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { cairo } from './build-status.mjs';

const OWNER = 'Mohamedsalah1770';
const NAME = 'mohamedsalah1770.github.io';
const OUT = 'reports/live.json';
const DAYS = 7;
const TIMELINE_COMMITS = 14;   // آخر كوميتات محفوظة للخط الزمني
const RUNS_KEPT = 12;          // آخر شغلانات محفوظة

// كوميتات البوت اللي بتولّد الملفات لوحدها — بتتحسب في العدّاد، بس الخط الزمني بيكتبها «تحديث تلقائي»
const BOT = /(\[bot\]|bot@|github-actions|content-updates-bot|links-bot)/i;

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
}

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

// الأسطر العربية المكتوبة بإيد في content-updates-lines.json مفتاحها «المسار@أول ٧ حروف».
// بنعكسها هنا: أول ٧ حروف من الكوميت → السطر العربي.
function arabicLines() {
  const raw = readJson('content-updates-lines.json', {}) || {};
  const map = {};
  for (const [key, line] of Object.entries(raw)) {
    if (key.startsWith('_')) continue;
    const sha7 = String(key).split('@')[1];
    if (!sha7 || !line) continue;
    if (!map[sha7]) map[sha7] = String(line);
  }
  return map;
}

// أسطر تاب «جوه الدروس والتطبيقات» — عربي مكتوب بإيد، كل سطر مربوط بالكوميت اللي عمله.
// دي أحسن حاجة للخط الزمني، لأنها بتقول «اتعمل إيه» بالعربي مش عنوان الكوميت.
function contentChanges() {
  const cu = readJson('content-updates.json', { items: [] }) || {};
  const out = [];
  for (const it of cu.items || []) {
    if (!it || !it.at) continue;
    const line = it.line || it.raw || '';
    if (!line) continue;
    const c = cairo(new Date(it.at));
    out.push({ at: c.iso, day: c.date, time: c.time, line: String(line), name: it.name || '', sha: String(it.sha || '').slice(0, 7) });
  }
  out.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  return out.slice(0, 12);
}

function commits() {
  const fmt = ['%H', '%cI', '%an', '%ae', '%s'].join('%x1f');
  const raw = git(['log', '-n', '400', '--date=iso-strict', `--format=${fmt}`]);
  const out = [];
  for (const line of raw.split('\n')) {
    if (!line) continue;
    const [sha, iso, an, ae, subject] = line.split('\x1f');
    const c = cairo(new Date(iso));
    out.push({
      sha,
      short: String(sha).slice(0, 7),
      at: c.iso,          // بتوقيت القاهرة
      day: c.date,
      time: c.time,
      author: an || '',
      subject: subject || '',
      bot: BOT.test(`${an} ${ae}`),
    });
  }
  return out;
}

async function runs() {
  // The repo is public, so allow local regeneration without a token. The Actions
  // endpoint's unauthenticated rate limit is enough for this one read; CI still
  // uses GITHUB_TOKEN as before.
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
  const url = `https://api.github.com/repos/${OWNER}/${NAME}/actions/runs?per_page=${RUNS_KEPT}`;
  try {
    const headers = {
      accept: 'application/vnd.github+json',
      'user-agent': 'salah-psych-live',
      'x-github-api-version': '2022-11-28',
    };
    if (token) headers.authorization = `Bearer ${token}`;
    const r = await fetch(url, { headers });
    if (!r.ok) return { list: [], note: `GitHub API رد ${r.status}` };
    const d = await r.json();
    const list = (d.workflow_runs || []).map((w) => {
      const started = w.run_started_at || w.created_at;
      const ended = w.updated_at;
      const stamp = w.status === 'completed' ? ended : started;
      const c = cairo(new Date(stamp));
      return {
        id: w.id,
        name: w.name || '',
        event: w.event || '',
        status: w.status || '',
        conclusion: w.conclusion || '',
        at: c.iso,          // وقت القاهرة: وقت الخلاص لو خلص، ووقت البداية لو لسه شغال
        started_at: started,
        updated_at: ended,
        url: w.html_url || '',
        sha: w.head_sha || '',
        title: (w.head_commit && w.head_commit.message ? String(w.head_commit.message).split('\n')[0] : ''),
      };
    });
    return { list, note: '' };
  } catch (e) {
    return { list: [], note: `الشغلانات مش متقراية: ${String(e.message || e).slice(0, 80)}` };
  }
}

// آخر نشر = آخر شغلانة «pages build and deployment». اللي اتلغى بيتخطّى
// (بيتولّد كتير لما بيبقى فيه push ورا push، ومش نتيجة نشر حقيقية).
function pickDeploy(list) {
  const pages = list.filter((r) => /pages build and deployment/i.test(r.name));
  if (!pages.length) return null;
  const real = pages.find((r) => r.conclusion && r.conclusion !== 'cancelled');
  return real || pages[0];
}

function lastBackup() {
  const entries = (readJson('reports/backups.json', { entries: [] }).entries || []).filter((e) => e && e.at);
  if (!entries.length) return null;
  const e = entries.slice().sort((a, b) => Date.parse(b.at) - Date.parse(a.at))[0];
  return { at: cairo(new Date(e.at)).iso, ok: !!e.ok, where: e.where || '', size: e.size || '', note: e.note || '' };
}

const all = commits();
const arMap = arabicLines();
const runData = await runs();

for (const c of all) {
  const line = arMap[c.short];
  if (line) c.ar = line;
}

const now = cairo(new Date());
const days = [];
for (let i = 0; i < DAYS; i++) {
  const d = cairo(new Date(Date.now() - i * 86400000)).date;
  days.push({ date: d, count: all.filter((c) => c.day === d).length });
}
const todayCount = (days[0] && days[0].count) || 0;
const weekCount = days.reduce((a, x) => a + x.count, 0);

// «آخر تعديل» = آخر كوميت مش من البوت. كوميتات التوليد التلقائي مش تعديل حد عمله.
const lastHuman = all.find((c) => !c.bot) || all[0] || null;

const deploy = pickDeploy(runData.list);

const payload = {
  note: 'شريط «دلوقتي» — بيتولّد بـ scripts/build-live.mjs من تاريخ git و GitHub Actions. متعدّلوش بإيد.',
  generated_at: now.iso,
  generated_cairo: { date: now.date, time: now.time },
  timezone: 'Africa/Cairo',
  repo: { owner: OWNER, name: NAME, url: `https://github.com/${OWNER}/${NAME}` },
  head: lastHuman
    ? { sha: lastHuman.sha, short: lastHuman.short, subject: lastHuman.subject, ar: lastHuman.ar || '', at: lastHuman.at, bot: false }
    : null,
  counts: { today: todayCount, week: weekCount, days },
  deploy: deploy
    ? { name: deploy.name, at: deploy.at, ok: deploy.conclusion === 'success', conclusion: deploy.conclusion, url: deploy.url }
    : null,
  backup: lastBackup(),
  runs: runData.list,
  runs_note: runData.note,
  changes: contentChanges(),
  commits: all.slice(0, TIMELINE_COMMITS).map((c) => ({
    short: c.short, subject: c.subject, ar: c.ar || '', at: c.at, day: c.day, bot: c.bot,
  })),
};

fs.mkdirSync('reports', { recursive: true });
fs.writeFileSync(OUT, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
console.log(`${OUT}: ${payload.commits.length} كوميت · ${payload.runs.length} شغلانة · النهارده ${todayCount} · الأسبوع ${weekCount}`);
if (runData.note) console.log(`ملاحظة: ${runData.note}`);
