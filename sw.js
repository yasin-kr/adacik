const CACHE = 'adacik-14535d979dfc9790';
const FILES = ["./Nunito-OFL.txt","./Nunito.woff","./adacik-foley-03.mp3","./adacik-music-01.mp3","./adacik-music-02.mp3","./adacik-music-03.mp3","./adacik-music-04.mp3","./adacik-music-05.mp3","./adacik-music-06.mp3","./adacik-music-07.mp3","./adacik-music-08.mp3","./adacik-music-09.mp3","./adacik-music-10.mp3","./app-PXPPGQZC.js","./app-T6WBGTFP.css","./apple-adacik-5.png","./bridges-01.webp","./bridges-02.webp","./bridges-03.webp","./bridges-04.webp","./bridges-05.webp","./bridges-06.webp","./bridges-07.webp","./bridges-08.webp","./bridges-09.webp","./bridges-10.webp","./bridges-11.webp","./bridges-12.webp","./bridges-13.webp","./bridges-14.webp","./bridges-15.webp","./bridges-16.webp","./bridges-17.webp","./bridges-18.webp","./canli-alt.webp","./canli-bridge-x.webp","./canli-bridge-y.webp","./canli-crown0.webp","./canli-crown1.webp","./canli-crown2.webp","./canli-crown3.webp","./canli-crown4.webp","./canli-crown5.webp","./canli-crown6.webp","./canli-crown7.webp","./canli-crown8.webp","./canli-crown9.webp","./canli-crownbud.webp","./canli-details.webp","./canli-early-alt.webp","./canli-early.webp","./canli-land0.webp","./canli-land1.webp","./canli-land2.webp","./canli-land3.webp","./canli-land4.webp","./canli-land5.webp","./canli-land6.webp","./canli-land7.webp","./canli-land8.webp","./canli-land9.webp","./chunk-3QBW2AOH.js","./chunk-5BEVYMCJ.js","./chunk-5D34YA3W.css","./chunk-5IOJ44RN.js","./chunk-5LBLK6AH.js","./chunk-5V67DUDJ.js","./chunk-6RXWLN4Q.js","./chunk-BHN5EK2N.js","./chunk-BIHKAGP3.js","./chunk-BTD6S4EQ.js","./chunk-CGK4J6SM.js","./chunk-E4L43MOY.js","./chunk-EO66ILCV.js","./chunk-FJSENLXI.js","./chunk-HIW6XOKB.js","./chunk-HJQHYNSP.js","./chunk-I26RU6RS.js","./chunk-JN6W3GL5.js","./chunk-KONMB747.js","./chunk-LNA6ZVSX.css","./chunk-LPSR4XOF.js","./chunk-LY2L4G47.js","./chunk-M7KEF6HE.js","./chunk-MP4QHTTS.js","./chunk-O4D655YW.js","./chunk-QFLK6Y6J.js","./chunk-RI4FHQYW.js","./chunk-S6LPCS62.js","./chunk-T2IBPJHK.js","./chunk-UADC3B3P.js","./chunk-UPB2O5XG.js","./chunk-V2EMGJTO.js","./chunk-VOVH7IQV.js","./chunk-WIY2B6AO.js","./chunk-WSVRJ4CO.js","./chunk-X4YVR37A.css","./chunk-YDZHDIXP.js","./chunk-Z3VPBIPM.js","./chunk-ZITU3LZL.js","./chunk-ZMRLYB7E.js","./clouds.webp","./deck-list.webp","./folk.webp","./gallery-ayaz.webp","./gallery-gokova.webp","./gallery-guz.webp","./gallery-kiraz.webp","./gallery-legend.webp","./gallery-papatya.webp","./gallery-village.webp","./garden-land.webp","./garden-props.webp","./hero.webp","./icon-5-192.png","./icon-5-512.png","./icon-mask-5.png","./icon.png","./index.html","./intro-5.webp","./life-gift.webp","./life-home.webp","./life-houses.webp","./life-masalsi.webp","./life-pet.webp","./life-profile.webp","./life-shop.webp","./life-walk-0.webp","./life-walk-1.webp","./life-walk-2.webp","./life-walk-3.webp","./life-walk-4.webp","./life-walk-5.webp","./manifest.webmanifest","./prize-art.webp","./puzzles-v1.bin","./regions-0.webp","./regions-1.webp","./regions-2.webp","./regions-3.webp","./regions-4.webp","./regions-5.webp","./regions-6.webp","./regions-7.webp","./regions-8.webp","./regions-9.webp","./route-dragon.webp","./route-plus.webp","./worlds-07.webp"];
const SCOPE = self.registration.scope;
const SHELL = new URL('./index.html', SCOPE).href;
const urls = FILES.map((path) => new URL(path, SCOPE).href);
const ASSETS = new Set(urls);
const EXTRA = new Set([67,74,76,80,81,83,88,96,97,98,104,106,108,109,111,120,121,122,123,124,125,126,127,128,129,130,131,132,137,138,139,140,141,142,143,144,145,146,147].map((i) => urls[i]));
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
