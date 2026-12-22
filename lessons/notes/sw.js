// Service worker for /lessons/notes/. Cache salah-notes-v3.
const CACHE = 'salah-notes-v4';
const PREV = 'salah-notes-v3';
const START = '/lessons/notes/';
const SHELL = [
  '/lessons/notes/',
  '/lessons/notes/manifest.webmanifest',
  '/lessons/notes/icons/icon.svg',
  '/fonts/cairo-arabic.woff2',
  '/fonts/cairo-latin.woff2',
  '/lessons/notes/stock-chart.svg',
];
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(SHELL.map(u => fetch(new Request(u, { cache: 'reload' }))
        .then(r => (r && r.ok ? c.put(u, r.clone()) : null))
        .catch(() => null))))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    if (PREV) await caches.delete(PREV);
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('salah-notes-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  const inScope = u.pathname.startsWith(START);
  const isFont = u.pathname.startsWith('/fonts/');
  if (!inScope && !isFont) return;
  const isDoc = r.mode === 'navigate' || (r.headers.get('accept') || '').includes('text/html');
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    if (isDoc) {
      try {
        const res = await fetch(r, {cache: 'no-store'});
        if (res && res.ok) c.put(r, res.clone());
        return res;
      } catch (err) {
        const hit = (await c.match(r, { ignoreSearch: true })) || (await c.match(START));
        if (hit) return hit;
        throw err;
      }
    }
    const hit = await c.match(r, { ignoreSearch: true });
    if (hit) {
      fetch(r).then(res => { if (res && res.ok) c.put(r, res.clone()); }).catch(() => {});
      return hit;
    }
    try {
      const res = await fetch(r);
      if (res && res.ok) c.put(r, res.clone());
      return res;
    } catch (err) {
      const page = await c.match(START);
      if (page) return page;
      throw err;
    }
  })());
});
