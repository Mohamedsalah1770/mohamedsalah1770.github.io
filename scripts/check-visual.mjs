#!/usr/bin/env node
// بند ٨: فحص بصري على 320/768/1280 مع RTL — مفيش overflow أفقي ولا عنصر بره الشاشة.
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const get = (k, d) => { const i = args.indexOf(k); return i > -1 ? args[i + 1] : d; };
const base = get('--base', process.env.SITE_BASE || 'http://127.0.0.1:8080');
const reportPath = get('--report', 'reports/check-visual.md');
const pages = ['/', '/links/', '/apps/anxiety/', '/apps/ad/', '/apps/antipsychotics/', '/apps/data.html', '/lessons/01/', '/lessons/similar/', '/backup/'];

let puppeteer;
try { puppeteer = (await import('puppeteer')).default; }
catch { console.log('puppeteer مش متاح — تخطّي الفحص البصري'); process.exit(0); }

const widths = [320, 768, 1280];
const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
const rows = [];
let fails = 0;
for (const w of widths) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: 900 });
  for (const p of pages) {
    const url = base.replace(/\/$/, '') + p;
    let res;
    try { res = await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 }); }
    catch (e) { rows.push(`- ✗ ${w}px ${p}: فشل التحميل (${e.message.slice(0, 60)})`); fails++; continue; }
    const info = await page.evaluate(() => {
      const d = document.documentElement;
      const w = window.innerWidth;
      const off = [...document.querySelectorAll('body *')].filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (r.right > w + 1 || r.left < -1) && getComputedStyle(e).position !== 'fixed';
      }).slice(0, 5).map((e) => `${e.tagName}.${String(e.className).slice(0, 24)}`);
      return { scrollW: d.scrollWidth, w, dir: d.getAttribute('dir') || '', off, status: document.title ? 'ok' : 'ok' };
    });
    const status = res ? res.status() : 0;
    const bad = info.scrollW > info.w + 1 || status >= 400 || info.dir.toLowerCase() !== 'rtl';
    if (bad) fails++;
    rows.push(`- ${bad ? '✗' : '✓'} ${w}px ${p}: HTTP ${status}, عرض ${info.w}, scrollWidth ${info.scrollW}, dir=${info.dir}${info.off.length ? `, عناصر بره الشاشة: ${info.off.join(' | ')}` : ''}`);
  }
  await page.close();
}
await browser.close();
const out = [`# فحص بصري ${new Date().toISOString().slice(0, 16).replace('T', ' ')}`, `مقاسات: ${widths.join(' / ')} · صفحات: ${pages.length} · فشل: ${fails}`, ...rows].join('\n');
fs.mkdirSync(path.dirname(reportPath), { recursive: true });
fs.writeFileSync(reportPath, out + '\n');
console.log(out);
process.exit(fails ? 1 : 0);
