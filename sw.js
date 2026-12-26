// Dhan Dispatch - offline support. App ki files phone me cache rehti hain, isliye net na ho to bhi app khulti hai.
// Files badlo to niche ka version number badha do (dd-v2, dd-v3 ...).
var CACHE = 'dd-v21';
var SHELL = ['./', 'index.html', 'admin.html', 'config.js', 'install.js', 'bg.svg', 'logo-128.png', 'favicon-32.png', 'favicon-48.png', 'manifest.webmanifest', 'admin.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  var same = url.origin === self.location.origin;
  var font = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !font) return; // Google Sheet wali API seedhe net par jaati hai, cache nahi hoti

  // Pehle cache se turant dikhao, peeche se nayi file la kar cache update karo
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(req, { ignoreSearch: same }).then(function (hit) {
      var net = fetch(req).then(function (r) {
        if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone());
        return r;
      }).catch(function () { return null; });
      if (hit) { e.waitUntil(net); return hit; }
      return net.then(function (r) {
        if (r) return r;
        if (req.mode === 'navigate') return c.match(/admin/.test(url.pathname) ? 'admin.html' : 'index.html');
        return Response.error();
      });
    });
  }));
});
