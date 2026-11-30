/* Ferro Service Worker: komplette App liegt im Cache und läuft ohne Netz. */
const VERSION = 'ferro-06f1ec535d9c';
const FILES = ["./assets/index-BDS3mvLv.js","./assets/index-Dck0pI7w.css","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./theme.js"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('ferro-') && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async (c) => {
    if (r.mode === 'navigate') return (await c.match('./index.html', { ignoreVary: true })) || fetch(r);
    return (await c.match(r, { ignoreSearch: true, ignoreVary: true })) || fetch(r);
  }));
});
