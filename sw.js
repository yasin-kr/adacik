const CACHE = 'adacik-511c85caab35c433';
const FILES = ["./Nunito-OFL.txt","./Nunito.woff","./adacik-foley-01.mp3","./app-EMX3FCND.js","./app-QA32M5YT.css","./biome5.webp","./biome6.webp","./biome7.webp","./biome8.webp","./biome9.webp","./bridge-x.webp","./bridge-y.webp","./chunk-DOXWM2SK.js","./chunk-JK3I55B6.js","./chunk-LCC5QGPN.js","./chunk-QPMGLWFI.js","./chunk-QUIJY76N.js","./chunk-QWFXI6CT.css","./clouds.webp","./crown0.webp","./crown1.webp","./crown2.webp","./crown3.webp","./crown4.webp","./crown5.webp","./crown6.webp","./crown7.webp","./crown8.webp","./crown9.webp","./crownbud.webp","./gallery-ayaz.webp","./gallery-gokova.webp","./gallery-guz.webp","./gallery-kiraz.webp","./gallery-legend.webp","./gallery-papatya.webp","./gallery-village.webp","./garden-land.webp","./garden-props.webp","./hero.webp","./icon-192.png","./icon-512.png","./icon.png","./index.html","./manifest.webmanifest","./meadow0.webp","./meadow5.webp","./puzzles-v1.bin","./regions-0.webp","./regions-1.webp","./regions-2.webp","./regions-3.webp","./regions-4.webp","./regions-5.webp","./regions-6.webp","./regions-7.webp","./regions-8.webp","./regions-9.webp","./turf0.webp","./turf1.webp","./turf2.webp","./turf3.webp","./turf4.webp","./turf5.webp","./worlds-07.webp"];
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
