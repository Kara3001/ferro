/* Ferro Service Worker: komplette App liegt im Cache und läuft ohne Netz. */
const VERSION = 'ferro-5c197f893780';
const FILES = ["./assets/Fuel-wJovcpq7.js","./assets/Wrapped-B61pbGjF.js","./assets/api-aSBLqtl6.js","./assets/index-DOHCu53c.js","./assets/index-f2ClpjqN.css","./assets/lifecycle-DCoY3Q0W.js","./assets/passport-BXZisDqc.js","./assets/pdf.min-CD9NmIym.js","./assets/pdf.worker.min-B5Yc7dP4.mjs","./assets/pdf.worker.min-KjUCs6t_.js","./assets/rivalry-BFvt9bwb.js","./assets/rolldown-runtime-DUjHZjTj.js","./assets/scan-BgAnppHd.js","./assets/screens-C4VpzP1j.js","./assets/screens-CVBZX17t.js","./assets/screens-DyMjLC4k.js","./assets/src-CohbRWDK.js","./assets/zxing_reader-DphUacma.wasm","./data/bls.json","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./theme.js"];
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
