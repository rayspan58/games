const USER = 'rayspan58';
const REPO = 'games';
const BRANCH = 'main';
const CACHE_NAME = 'offline-app-v2';

// Bepaal automatisch het basispad (bijv. '/jouw-repo-naam/' of '/')
const BASE_PATH = self.location.pathname.replace('sw.js', '');

self.addEventListener('install', (event) => {
  event.waitUntil(
    fetch(`https://github.com{USER}/${REPO}/git/trees/${BRANCH}?recursive=1`)
      .then((res) => res.json())
      .then((data) => {
        const urlsToCache = [BASE_PATH, `${BASE_PATH}index.html`];

        if (data && data.tree) {
          data.tree.forEach((item) => {
            // Sla alleen relevante webbestanden op en negeer README.md of verborgen bestanden
            if (
              item.type === 'blob' &&
              !item.path.startsWith('.') &&
              !item.path.endsWith('.md') &&
              item.path !== 'sw.js'
            ) {
              urlsToCache.push(`${BASE_PATH}${item.path}`);
            }
          });
        }

        return caches.open(CACHE_NAME).then((cache) => {
          // Cache elk bestand afzonderlijk zodat 1 fout niet alles blokkeert
          return Promise.allSettled(
            urlsToCache.map((url) => cache.add(url))
          );
        });
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null))
      )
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

      // Als het nog niet in de cache zit, haal het op en sla het alsnog op
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200) {
          return networkResponse;
        }
        const responseClone = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseClone);
        });
        return networkResponse;
      });
    })
  );
});
