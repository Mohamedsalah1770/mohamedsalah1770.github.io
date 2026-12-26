// Service worker for /lessons/12/. Cache salah-lesson-12-v13.
const CACHE = 'salah-lesson-12-v13';
const PREV = 'salah-lesson-12-v12';
const START = '/lessons/12/';
const SHELL = ['/lessons/12/', '/lessons/12/manifest.webmanifest', '/lessons/12/icons/icon-192.png', '/lessons/12/icons/icon-512.png'];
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
