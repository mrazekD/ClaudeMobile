const CACHE = 'housing-calc-v1';

self.addEventListener('install', e => {
  const base = self.registration.scope;
  const ASSETS = [
    base,
    base + 'manifest.json',
    base + 'icons/icon-192.png',
    base + 'icons/icon-512.png',
  ];
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
