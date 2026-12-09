const CACHE_NAME = 'rayspan-games-auto-v4';
const API_URL = 'https://github.com';

// Vul hier al je bestanden in (vergeet de komma aan het einde van elke regel niet)
const BESTANDEN = [
  '',
  'index.html',
  'manifest.json',
  'Build/header.js',
  'sudoku.html',
  'yahtzee.html',
  'binairo.html',
  'tectonic.html',
  'tic-tac-toe.html',
  'memory.html',
  'solitair.html',
  'freecel.html',
  'spider.html',
  'minesweeper.html',
  'slider.html',
  'hangman.html',
  'backgammon.html',
  'wordle.html',
  'mastermind.html',
  'Build/sudoku.png',
  'Build/yahtzee.png',
  'Build/tectonic.png',
  'Build/mine.png',
  'Build/slider.png',
  'Build/hangman.png',
  'Build/mastermind.png',
  'Build/wordle.png',
  'Build/style.css',
  'Build/main.js',
  'Build/main.css',
  'Build/slide.js',
  'Build/jquery-3.6.1.js'
  

// 1. Installeren: sla alle bestanden uit de lijst op
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        // Slaat elk bestand los op, zodat 1 typfoutje niet de hele app blokkeert
        return Promise.allSettled(
          BESTANDEN.map((bestand) => cache.add(bestand))
        );
      })
      .then(() => self.skipWaiting())
  );
});

// 2. Activeren: ruim oude caches op
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null))
      )
    ).then(() => self.clients.claim())
  );
});

// 3. Offline opvragen: geef bestanden uit de cache terug
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
      return cachedResponse || fetch(event.request).catch(() => {
        if (event.request.mode === 'navigate') {
          return caches.match('index.html');
        }
      });
    })
  );
});
