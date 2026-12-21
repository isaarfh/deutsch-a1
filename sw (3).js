var CACHE = 'deutsch-a1-v21';
var FILES = ['./', 'index.html', 'style.css', 'app.js', 'lesson.js', 'manifest.webmanifest',
  'cairo-arabic-400.woff2', 'cairo-latin-400.woff2',
  'jakarta-latin-400.woff2',
  'icon-192.png', 'icon-512.png', 'bild-scene.jpg',
  'bild-w01.jpg',
  'bild-w02.jpg',
  'bild-w03.jpg',
  'bild-w04.jpg',
  'bild-w05.jpg',
  'bild-w06.jpg',
  'bild-w07.jpg',
  'bild-w08.jpg',
  'bild-w09.jpg',
  'bild-w10.jpg',
  'bild-w11.jpg',
  'bild-w12.jpg',
  'bild-w13.jpg',
  'bild-w14.jpg'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  // pages: always try the network first so a link opens the current build, fall back to cache offline
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put('index.html', copy); });
        }
        return res;
      }).catch(function () { return caches.match('index.html'); })
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      }).catch(function () { return caches.match('index.html'); });
    })
  );
});
