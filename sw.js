/* Страница открывается из памяти телефона, свежая версия подтягивается в фоне и видна при следующем запуске. */
var NAME = 'life-os', FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(NAME).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  var key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(NAME).then(function (c) {
    return c.match(key).then(function (hit) {
      var net = fetch(e.request, { cache: 'no-cache' }).then(function (r) { return r.ok ? c.put(key, r.clone()).then(function () { return r; }) : r; });
      if (!hit) return net;
      e.waitUntil(net.catch(function () { }));
      return hit;
    });
  }));
});
