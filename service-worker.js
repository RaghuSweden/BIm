
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open('bimlogiq-v1').then((cache) => {
      return cache.addAll([
        './offline.html',
        './',
        './index.html',
        './app.js',
        './styles.css',
        './manifest.webmanifest',
        './assets/icons/icon-192.svg',
        './assets/icons/icon-512.svg'
      ]);
    })
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== 'bimlogiq-v1').map(k => caches.delete(k))
    ))
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => caches.match('./offline.html'))
    );
    return;
  }

  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request).then((response) => {
        const copy = response.clone();
        caches.open('bimlogiq-v1').then((cache) => cache.put(event.request, copy));
        return response;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
