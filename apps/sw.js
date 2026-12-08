// Retired shared worker: cleans itself up, then unregisters so each app can own its own scope.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    await caches.delete('salah-apps-v1');
    await self.registration.unregister();
  })());
});
