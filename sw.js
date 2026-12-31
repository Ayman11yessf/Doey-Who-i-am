// Service worker بسيط: يعمل الموقع (الواجهة) دون اتصال، ويجلب الجديد أولاً عند وجود إنترنت
const CACHE = 'doey-v38';
const SHELL = ['./', 'index.html', 'main.js', 'config.js', 'icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  const store = res => { if (res && res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; };
  if (/\.(webp|png|jpg|jpeg|svg|ico)$/.test(u.pathname)) { e.respondWith(caches.match(r).then(h => h || fetch(r).then(store))); return; }
  e.respondWith(fetch(r).then(store).catch(() => caches.match(r).then(h => h || caches.match('index.html'))));
});
