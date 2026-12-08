// Service worker for antipsychotics only. Scope: /apps/antipsychotics/
const CACHE = 'salah-antipsychotics-v1';
const SHELL = ['/apps/antipsychotics/', '/apps/antipsychotics/manifest.webmanifest', '/apps/antipsychotics/icons/icon-192.png', '/apps/antipsychotics/icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin || !u.pathname.startsWith('/apps/antipsychotics/')) return;
  e.respondWith(caches.open(CACHE).then(async c => {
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
      const page = await c.match('/apps/antipsychotics/');
      if (page) return page;
      throw err;
    }
  }));
});
