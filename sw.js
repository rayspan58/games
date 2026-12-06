const CACHE_NAME = 'rayspan-games-auto-v1';
const API_URL = 'https://github.com';

self.addEventListener('install', (event) => {
  event.waitUntil(
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        const filesToCache = ['/games/', '/games/index.html'];

        if (data && data.tree) {
          data.tree.forEach((item) => {
            if (
              item.type === 'blob' &&
              !item.path.startsWith('.') &&
              !item.path.endsWith('.md') &&
              item.path !== 'sw.js'
            ) {
              filesToCache.push(`/games/${item.path}`);
            }
          });
        }

        return caches.open(CACHE_NAME).then((cache) => {
          return Promise.allSettled(filesToCache.map((url) => cache.add(url)));
        });
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request)
        .then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200) {
            return networkResponse;
          }
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
          return networkResponse;
        })
        .catch(() => {
          if (event.request.mode === 'navigate') {
            return caches.match('/games/index.html');
          }
        });
    })
  );
});
