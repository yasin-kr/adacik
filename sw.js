const CACHE = 'adacik-2a88e134f28b7178';
const FILES = ["./Nunito-OFL.txt","./Nunito.woff","./app-7H37OJ7C.js","./app-Y53O2KKT.css","./bridge-x.webp","./bridge-y.webp","./chunk-JAHOA4ND.js","./chunk-OJZ6SVF2.js","./clouds.webp","./hero.webp","./icon-192.png","./icon-512.png","./icon.png","./index.html","./land0.webp","./land1.webp","./land2.webp","./land3.webp","./land4.webp","./land5.webp","./manifest.webmanifest","./tree0.webp","./tree1.webp","./tree2.webp","./tree3.webp","./tree4.webp"];
const SCOPE = self.registration.scope;
const SHELL = new URL('./index.html', SCOPE).href;
const ASSETS = new Set(FILES.map(path => new URL(path, SCOPE).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    // Publish only after the complete new offline set is available.
    const cache = await caches.open(CACHE);
    await cache.addAll([...ASSETS].map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('adacik-') && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(SCOPE)) return;
  const url = new URL(request.url);
  const root = new URL(SCOPE);
  if (request.mode === 'navigate' &&
      (url.pathname === root.pathname || url.pathname === new URL(SHELL).pathname)) {
    event.respondWith((async () => {
      try {
        const live = await fetch(request, { cache: 'no-cache' });
        if (live.ok) return live;
      } catch { /* offline */ }
      return (await (await caches.open(CACHE)).match(SHELL)) || Response.error();
    })());
  } else if (ASSETS.has(request.url)) {
    event.respondWith(caches.open(CACHE).then(async cache =>
      (await cache.match(request)) || fetch(request)));
  }
});
