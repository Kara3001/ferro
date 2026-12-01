/* Ferro Service Worker: komplette App liegt im Cache und läuft ohne Netz. */
const VERSION = 'ferro-7208a8ef7a17';
const FILES = ["./assets/Fuel-mYf2ecqq.js","./assets/Wrapped-Dw2bI9LQ.js","./assets/api-CqhIiAxx.js","./assets/index-DsOTrASq.js","./assets/index-f2ClpjqN.css","./assets/lifecycle-DIDzJNMJ.js","./assets/passport-BakPjRJF.js","./assets/pdf.min-CD9NmIym.js","./assets/pdf.worker.min-B5Yc7dP4.mjs","./assets/pdf.worker.min-KjUCs6t_.js","./assets/rivalry-Dv-EUXSI.js","./assets/rolldown-runtime-DUjHZjTj.js","./assets/scan-D8bBvd8k.js","./assets/screens-B2AKTX1u.js","./assets/screens-CC0Y60uo.js","./assets/screens-CHcMWKJO.js","./assets/src-CohbRWDK.js","./assets/zxing_reader-DphUacma.wasm","./data/bls.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./theme.js"];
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
    const hit = await c.match(r, { ignoreSearch: true, ignoreVary: true });
    if (hit) return hit;
    const res = await fetch(r);
    if (res.ok && new URL(r.url).pathname.includes('/ocr/')) void c.put(r, res.clone());
    return res;
  }));
});
