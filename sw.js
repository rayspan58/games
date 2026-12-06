const CACHE_NAME = 'sudoku-v1';
const FILES_TO_CACHE = [
  './',
  './index.html',
  './sudoku.html',
  './yahtzee.html',  
  './binairo.html',
  './tectonic.html',  
  './tic-tac-toe.html',
  './memory.html',
  './solitair.html',
  './freecel.html',
  './spider.html',
  './minesweeper.html',
  './slider.html',
  './hangman.html',  
  './header.js',
  './favicon.jpg',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
