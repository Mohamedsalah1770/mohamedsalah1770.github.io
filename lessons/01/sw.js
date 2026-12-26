// Service worker for /lessons/01/. Cache salah-lesson-01-v11.
const CACHE = 'salah-lesson-01-v11';
const PREV = 'salah-lesson-01-v10';
const START = '/lessons/01/';
const SHELL = ['/lessons/01/', '/lessons/01/manifest.webmanifest', '/lessons/01/icons/icon-192.png', '/lessons/01/icons/icon-512.png'];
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
  if (u.origin !== location.origin || !u.pathname.startsWith(START)) return;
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
