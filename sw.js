// Service worker tối giản: lưu vỏ app để mở nhanh; dữ liệu luôn lấy từ mạng (Apps Script).
var V = 'fcbvn-vo-v1';
var VO = ['./', 'index.html', 'manifest.webmanifest', 'icons/logo.png', 'icons/favicon-64.png', 'icons/icon-192.png'];
self.addEventListener('install', function(e){ e.waitUntil(caches.open(V).then(function(c){ return c.addAll(VO); })); self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k !== V; }).map(function(k){ return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener('fetch', function(e){
  var u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;   // không đụng tới Google
  e.respondWith(fetch(e.request).then(function(r){
    var c = r.clone(); caches.open(V).then(function(ca){ ca.put(e.request, c); }); return r;
  }).catch(function(){ return caches.match(e.request).then(function(r){ return r || caches.match('index.html'); }); }));
});
