// Service worker for /lessons/02/. Cache salah-lesson-02-v14-visual11-r1.
const CACHE = 'salah-lesson-02-v14-visual11-r1';
const PREV = 'salah-lesson-02-v13-visual11-r1';
const START = '/lessons/02/';
const SHELL = ["/lessons/02/", "/lessons/02/manifest.webmanifest", "/lessons/02/icons/icon-192.png", "/lessons/02/icons/icon-512.png", "/lessons/02/app-1.js", "/lessons/02/style.css", "/lessons/02/app-2.js", "/lessons/02/style-2.css", "/lessons/02/style-3.css", "/lessons/02/app-3.js", "/lessons/02/app-4-safe.js", "/lessons/02/app-5.js", "/lessons/02/style-4.css", "/lessons/02/app-6.js", "/lessons/02/style-5.css", "/lessons/02/app-7.js", "/lessons/02/style-6.css", "/lessons/02/app-8.js", "/lessons/02/style-7.css", "/lessons/02/app-9.js", "/lessons/02/style-8.css", "/lessons/02/app-10.js", "/lessons/02/style-9.css", "/lessons/02/app-11.js", "/lessons/02/style-10.css", "/lessons/02/app-12.js", "/lessons/02/style-11.css", "/lessons/02/app-13.js", "/lessons/02/style-12.css", "/lessons/02/app-14-typofix.js", "/lessons/02/style-13-lesson11.css", "/lessons/02/app-15-lesson11.js", "/fonts/cairo-arabic.woff2", "/fonts/cairo-latin-ext.woff2", "/fonts/cairo-latin.woff2"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    if (PREV) await caches.delete(PREV);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin || (!u.pathname.startsWith(START) && !u.pathname.startsWith("/fonts/cairo-"))) return;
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
