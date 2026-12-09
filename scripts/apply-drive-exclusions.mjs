#!/usr/bin/env node
// Keep explicitly excluded Drive files out of the hand-maintained References tab.
// Exclusions live in links/meta.json so more Drive file IDs can be added later.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const meta = JSON.parse(fs.readFileSync(path.join(ROOT, 'links/meta.json'), 'utf8'));
const excluded = new Set(meta.excludedDriveFileIds || []);
const file = path.join(ROOT, 'index.html');
let html = fs.readFileSync(file, 'utf8');
const start = html.indexOf('<div class="subpanel" data-sub="books"');
const end = html.indexOf('<div class="subpanel" data-sub="folders"', start);
if (start < 0 || end < 0) throw new Error('Could not locate References books section');
const prefix = html.slice(0, start);
let books = html.slice(start, end);
const suffix = html.slice(end);
const cardRe = /<a\b(?=[^>]*\bclass="card item")(?=[^>]*\bhref="([^\"]*drive\.google\.com\/file\/d\/([^/?#]+)[^\"]*)")[^>]*>[\s\S]*?<\/a>/g;
let removed = 0;
books = books.replace(cardRe, (card, href, id) => {
  if (!excluded.has(id)) return card;
  removed++;
  return '';
});
const count = (books.match(/<a\b[^>]*\bclass="card item"/g) || []).length;
books = books.replace(/(data-sub="books"[\s\S]*?<span class="n">)\d+(<\/span>)/, `$1${count}$2`);
html = prefix + books + suffix;
fs.writeFileSync(file, html);
console.log(`References exclusions applied: removed ${removed}, ${count} book cards remain`);
