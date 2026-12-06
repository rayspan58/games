const USER = 'rayspan58';
const REPO = 'games';
const BRANCH = 'main';
const CACHE_NAME = 'gh-games-cache-v1';

// Voeg hier je hoofdbestanden uit de root toe
const ROOT_FILES = [
  `/${REPO}/`,
  `/${REPO}/index.html`
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    fetch(`https://github.com{USER}/${REPO}/git/trees/${BRANCH}?recursive=1`)
      .then((res) => res.json())
      .then((data) => {
        // Filter alle bestanden die in de map 'build/' staan
        const buildFiles = data.tree
          .filter((item) => item.type === 'blob' && item.path.startsWith('build/'))
          .map((item) => `/${REPO}/${item.path}`);

        // Combineer de root-bestanden met alle gevonden bestanden uit 'build/'
        const allFilesToCache = [...ROOT_FILES, ...buildFiles];

        return caches.open(CACHE_NAME).then((cache) => {
          return cache.addAll(allFilesToCache);
        });
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.map((key) => key !== CACHE_NAME ? caches.delete(key) : null)
    ))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((res) => res || fetch(event.request))
  );
});
