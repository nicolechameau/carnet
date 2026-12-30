const CACHE = 'carnet-hk-910af1d51af7';
const ASSETS = ["./", "./index.html", "./carnet.bin", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
self.addEventListener('install', event => {
  event.waitUntil((async () => { const cache = await caches.open(CACHE); await cache.addAll(ASSETS.map(path => new Request(path, {cache:'reload'}))); await self.skipWaiting(); })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {const names = await caches.keys(); await Promise.all(names.filter(n => n.startsWith('carnet-hk-') && n !== CACHE).map(n => caches.delete(n))); await self.clients.claim();})());
});
self.addEventListener('fetch', event => {
  const req = event.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req,{ignoreSearch:true}); if (cached) return cached;
    if (req.mode === 'navigate') { try {return await fetch(req);} catch {return await cache.match('./index.html');} }
    return fetch(req);
  })());
});
