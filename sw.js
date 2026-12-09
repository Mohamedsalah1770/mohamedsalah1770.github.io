// Service worker للهَب على /. Cache salah-hub-v1.
// التطبيقات والدروس عندهم service workers بتاعتهم على scopes أضيق، فبنقسّم هنا:
// - أي صفحة أو ملف بيانات (links.json / changelog.json / reports/status.json): نت الأول دايمًا (عشان التابات ما توريش نسخة قديمة)، والكاش بس لو النت وقع.
// - أيقونات وملفات ثابتة: كاش الأول مع تحديث في الخلفية.
const CACHE = 'salah-hub-v6';
const SHELL = [
  '/',
  '/links/links.json',
  '/changelog.json',
  '/content-updates.json',
  '/reports/live.json',
  '/manifest.webmanifest',
  '/icons/icon-180.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];
// دي مساحات مش بتاعتنا — التطبيقات والدروس بيحكموا نفسهم
const OTHERS = ['/apps/', '/lessons/'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k.startsWith('salah-hub-') && k !== CACHE).map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (OTHERS.some((p) => u.pathname.startsWith(p))) return;

  const isDoc = r.mode === 'navigate' || (r.headers.get('accept') || '').includes('text/html');
  const isData =
    u.pathname === '/links/links.json' ||
    u.pathname === '/changelog.json' ||
    u.pathname === '/content-updates.json' ||
    u.pathname === '/reports/live.json' ||
    u.pathname === '/reports/status.json';

  e.respondWith(
    (async () => {
      const c = await caches.open(CACHE);
      if (isDoc || isData) {
        try {
          const res = await fetch(r, { cache: 'no-store' });
          if (res && res.ok) c.put(r, res.clone());
          return res;
        } catch (err) {
          const hit = await c.match(r, { ignoreSearch: true });
          if (hit) return hit;
          throw err;
        }
      }
      const hit = await c.match(r, { ignoreSearch: true });
      if (hit) {
        fetch(r)
          .then((res) => { if (res && res.ok) c.put(r, res.clone()); })
          .catch(() => {});
        return hit;
      }
      const res = await fetch(r);
      if (res && res.ok) c.put(r, res.clone());
      return res;
    })()
  );
});
