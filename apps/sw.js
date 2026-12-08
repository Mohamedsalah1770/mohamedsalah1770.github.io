const CACHE = 'salah-apps-v1';
const PRECACHE = [
  '/apps/ad.webmanifest', '/apps/anxiety.webmanifest', '/apps/antipsychotics.webmanifest',
  '/apps/icons/ad-192.png', '/apps/icons/ad-512.png',
  '/apps/icons/anxiety-192.png', '/apps/icons/anxiety-512.png',
  '/apps/icons/antipsychotics-192.png', '/apps/icons/antipsychotics-512.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(PRECACHE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || url.pathname.indexOf('/apps/') !== 0) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(req).then(function (hit) {
      const net = fetch(req).then(function (res) {
        if (res && res.ok) c.put(req, res.clone());
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    });
  }));
});
