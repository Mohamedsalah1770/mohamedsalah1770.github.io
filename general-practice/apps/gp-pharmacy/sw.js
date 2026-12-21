// Service worker for /general-practice/apps/gp-pharmacy/. Cache salah-gp-pharmacy-v1.
const CACHE = 'salah-gp-pharmacy-v23';
const PREV = 'salah-gp-pharmacy-v22';
const OLDER = null;
const START = '/general-practice/apps/gp-pharmacy/';
const SHELL = ['/general-practice/apps/gp-pharmacy/', '/general-practice/apps/gp-pharmacy/manifest.json', '/general-practice/apps/gp-pharmacy/icons/icon-192.png', '/general-practice/apps/gp-pharmacy/icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.indexOf('salah-gp-pharmacy-') === 0 && k !== CACHE).map(k => caches.delete(k)));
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
        const res = await fetch(r);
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
