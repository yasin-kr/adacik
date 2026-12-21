const CACHE = 'adacik-64fa3792cc9fb75d';
const FILES = ["./Nunito-OFL.txt","./Nunito.woff","./adacik-foley-03.mp3","./adacik-music-01.mp3","./adacik-music-02.mp3","./adacik-music-03.mp3","./adacik-music-04.mp3","./adacik-music-05.mp3","./adacik-music-06.mp3","./adacik-music-07.mp3","./adacik-music-08.mp3","./adacik-music-09.mp3","./adacik-music-10.mp3","./app-QFTS4IPR.css","./app-SIRDWMZB.js","./apple-adacik-5.png","./biome5.webp","./biome6.webp","./biome7.webp","./biome8.webp","./biome9.webp","./bridge-x.webp","./bridge-y.webp","./bridges-01.webp","./bridges-02.webp","./bridges-03.webp","./bridges-04.webp","./bridges-05.webp","./bridges-06.webp","./bridges-07.webp","./bridges-08.webp","./bridges-09.webp","./bridges-10.webp","./bridges-11.webp","./chunk-4NBG7Q5Y.js","./chunk-55EHYYXO.js","./chunk-5BEVYMCJ.js","./chunk-5D34YA3W.css","./chunk-7SY4MH3P.js","./chunk-7Z2B2GYZ.js","./chunk-EGXYHJF5.js","./chunk-ENWXUF67.js","./chunk-FS6U3PNR.js","./chunk-GH2FCZNH.css","./chunk-H6OORCTA.css","./chunk-J6KOI2UZ.js","./chunk-J7JLCM6V.js","./chunk-L5YRQBM7.js","./chunk-L7NCYO3G.js","./chunk-MXXHLRIQ.js","./chunk-NANGX4OU.js","./chunk-OK3JJ5QK.js","./chunk-PR26OAND.js","./chunk-QAGPLH7K.js","./chunk-QSVTPBS7.js","./chunk-QUIJY76N.js","./chunk-T6F3PVQE.js","./chunk-TEB27NFY.js","./chunk-UOJMCN6F.js","./chunk-WMZ7MMRY.js","./chunk-WNX6GJWW.js","./chunk-XGB6RVHO.js","./chunk-XIDNOYRK.js","./chunk-XISATFTF.js","./chunk-XKOAJOR7.js","./chunk-YIQN24EC.js","./clouds.webp","./crown0.webp","./crown1.webp","./crown2.webp","./crown3.webp","./crown4.webp","./crown5.webp","./crown6.webp","./crown7.webp","./crown8.webp","./crown9.webp","./crownbud.webp","./deck-list.webp","./folk.webp","./gallery-ayaz.webp","./gallery-gokova.webp","./gallery-guz.webp","./gallery-kiraz.webp","./gallery-legend.webp","./gallery-papatya.webp","./gallery-village.webp","./garden-land.webp","./garden-props.webp","./hero.webp","./icon-5-192.png","./icon-5-512.png","./icon-mask-5.png","./icon.png","./index.html","./intro-5.webp","./life-gift.webp","./life-home.webp","./life-pet.webp","./life-profile.webp","./life-shop.webp","./manifest.webmanifest","./meadow0.webp","./meadow5.webp","./prize-art.webp","./puzzles-v1.bin","./regions-0.webp","./regions-1.webp","./regions-2.webp","./regions-3.webp","./regions-4.webp","./regions-5.webp","./regions-6.webp","./regions-7.webp","./regions-8.webp","./regions-9.webp","./route-atlas.webp","./route-dragon.webp","./route-filiz.webp","./route-map.webp","./route-path.webp","./route-plus.webp","./turf0.webp","./turf1.webp","./turf2.webp","./turf3.webp","./turf4.webp","./turf5.webp","./worlds-07.webp"];
const SCOPE = self.registration.scope;
const SHELL = new URL('./index.html', SCOPE).href;
const urls = FILES.map((path) => new URL(path, SCOPE).href);
const ASSETS = new Set(urls);
const EXTRA = new Set([43,44,45,49,57,59,61,62,80,82,84,85,87,96,97,98,99,100,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121].map((i) => urls[i]));
const TRACKS = new Set(urls.filter((url) => /\/adacik-music-\d{2}\.mp3$/.test(url)));
const inFlight = new Map();
let warming;

// Download optional modules, artwork and music just once if a user request
// arrives during a cache fill. Keep responses usable when storage is full.
async function load(url, background) {
  let cache;
  try {
    cache = await caches.open(CACHE);
    const file = await cache.match(url);
    if (file) return { file };
  } catch {
    /* Private mode can disable Cache Storage. */
  }
  const file = await fetch(url, {
    cache: 'no-cache',
    ...(background && { priority: 'low' }),
  });
  const type = file.headers.get('Content-Type') || '';
  const supported = TRACKS.has(url)
    ? /^(audio\/|application\/octet-stream)/i.test(type)
    : !/^text\/html/i.test(type);
  if (cache && !file.redirected && file.status === 200 && supported) {
    const saving = cache.put(url, file.clone()).catch(() => {});
    return { file, saving };
  }
  return { file };
}

function optional(url, background = false) {
  if (!inFlight.has(url)) {
    const result = load(url, background);
    const saved = result
      .then(
        (r) => r.saving,
        () => {}
      )
      .finally(() => inFlight.delete(url));
    inFlight.set(url, { result, saved });
  }
  return inFlight.get(url);
}

// Do not extend install/activate with secondary downloads. The first game
// fetch keeps the two background lanes alive without delaying its response.
async function warmExtras() {
  const cache = await caches.open(CACHE);
  const missing = new Set(EXTRA);
  for (const item of await cache.keys()) missing.delete(item.url);
  const queue = missing.values();
  async function fill() {
    for (const url of queue) {
      if (self.navigator?.onLine === false || self.navigator?.connection?.saveData) return;
      await optional(url, true).saved;
    }
  }
  await Promise.all([fill(), fill()]);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const core = urls.filter((url) => !TRACKS.has(url) && !EXTRA.has(url));
      await cache.addAll(core.map((url) => new Request(url, { cache: 'no-cache' })));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // Keep the preceding build so an open tab can still import its lazy
      // modules. Never serve an old unversioned shell or game file from it.
      const old = (await caches.keys()).filter((key) => key.startsWith('adacik-') && key !== CACHE);
      await Promise.all(old.slice(0, -1).map((key) => caches.delete(key)));
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(SCOPE)) return;
  const url = new URL(request.url);
  const root = new URL(SCOPE);
  const home =
    request.mode === 'navigate' &&
    (url.pathname === root.pathname || url.pathname === new URL(SHELL).pathname);
  if (home) {
    event.respondWith(
      (async () => {
        try {
          const live = await fetch(request, { cache: 'no-cache' });
          if (live.ok) return live;
        } catch {
          /* offline */
        }
        return (await (await caches.open(CACHE)).match(SHELL)) || Response.error();
      })()
    );
  } else if (TRACKS.has(request.url) || EXTRA.has(request.url)) {
    // Web Audio uses complete files. Let the browser handle media range requests.
    if (request.headers.has('Range')) return;
    const { result, saved } = optional(request.url);
    event.waitUntil(saved);
    event.respondWith(
      result.then(
        (r) => r.file.clone(),
        () => Response.error()
      )
    );
  } else if (ASSETS.has(request.url)) {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => (await cache.match(request)) || fetch(request))
    );
  } else if (/^(?:app|chunk)-[A-Z0-9]+\.(?:js|css)$/.test(request.url.slice(SCOPE.length))) {
    event.respondWith(caches.match(request).then((r) => r || fetch(request)));
  }
  if (
    !warming &&
    (home || ASSETS.has(request.url)) &&
    !TRACKS.has(request.url) &&
    !self.navigator?.connection?.saveData &&
    self.navigator?.onLine !== false
  ) {
    warming = warmExtras().catch(() => {});
    event.waitUntil(warming);
  }
});
