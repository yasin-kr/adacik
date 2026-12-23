const CACHE = 'adacik-62a4b5650db7afb5';
const FILES = ["./Nunito-OFL.txt","./Nunito.woff","./adacik-foley-03.mp3","./adacik-music-01.mp3","./adacik-music-02.mp3","./adacik-music-03.mp3","./adacik-music-04.mp3","./adacik-music-05.mp3","./adacik-music-06.mp3","./adacik-music-07.mp3","./adacik-music-08.mp3","./adacik-music-09.mp3","./adacik-music-10.mp3","./app-CVRAYHLK.css","./app-VH2HI3OY.js","./apple-adacik-5.png","./biome5.webp","./biome6.webp","./biome7.webp","./biome8.webp","./biome9.webp","./bridge-x.webp","./bridge-y.webp","./bridges-01.webp","./bridges-02.webp","./bridges-03.webp","./bridges-04.webp","./bridges-05.webp","./bridges-06.webp","./bridges-07.webp","./bridges-08.webp","./bridges-09.webp","./bridges-10.webp","./bridges-11.webp","./bridges-12.webp","./bridges-13.webp","./bridges-14.webp","./bridges-15.webp","./bridges-16.webp","./bridges-17.webp","./bridges-18.webp","./chunk-2PBNOPVK.js","./chunk-2TPBBWUL.js","./chunk-3QBW2AOH.js","./chunk-5BEVYMCJ.js","./chunk-5D34YA3W.css","./chunk-5IOJ44RN.js","./chunk-5LBLK6AH.js","./chunk-B2O3PT5Y.js","./chunk-BHN5EK2N.js","./chunk-BIHKAGP3.js","./chunk-BTD6S4EQ.js","./chunk-CGK4J6SM.js","./chunk-E2E35HPU.js","./chunk-E4L43MOY.js","./chunk-H6TLMYUX.js","./chunk-HIW6XOKB.js","./chunk-I7ROMW6V.js","./chunk-LAOOGG7Q.js","./chunk-LKYB7EAB.js","./chunk-LV35HZ6H.js","./chunk-M54DORHB.js","./chunk-N3WUI5JZ.js","./chunk-NHJOA4RV.js","./chunk-NJ45P7MZ.js","./chunk-PAWOXFUW.js","./chunk-PSG4XTFM.js","./chunk-QECD5C4O.js","./chunk-QFLK6Y6J.js","./chunk-R3FCGDMW.js","./chunk-RAM5STFG.js","./chunk-T6GY4SUF.js","./chunk-U4AL6T6T.js","./chunk-UM7HT26F.css","./chunk-UPB2O5XG.js","./chunk-VRDVMFCG.js","./chunk-X4YVR37A.css","./chunk-XAE6VXWE.js","./chunk-YQIKGG4U.js","./clouds.webp","./crown0.webp","./crown1.webp","./crown2.webp","./crown3.webp","./crown4.webp","./crown5.webp","./crown6.webp","./crown7.webp","./crown8.webp","./crown9.webp","./crownbud.webp","./deck-list.webp","./folk.webp","./gallery-ayaz.webp","./gallery-gokova.webp","./gallery-guz.webp","./gallery-kiraz.webp","./gallery-legend.webp","./gallery-papatya.webp","./gallery-village.webp","./garden-land.webp","./garden-props.webp","./hero.webp","./icon-5-192.png","./icon-5-512.png","./icon-mask-5.png","./icon.png","./index.html","./intro-5.webp","./life-gift.webp","./life-home.webp","./life-pet.webp","./life-profile.webp","./life-shop.webp","./manifest.webmanifest","./meadow0.webp","./meadow5.webp","./prize-art.webp","./puzzles-v1.bin","./regions-0.webp","./regions-1.webp","./regions-2.webp","./regions-3.webp","./regions-4.webp","./regions-5.webp","./regions-6.webp","./regions-7.webp","./regions-8.webp","./regions-9.webp","./route-dragon.webp","./route-plus.webp","./turf0.webp","./turf1.webp","./turf2.webp","./turf3.webp","./turf4.webp","./turf5.webp","./worlds-07.webp"];
const SCOPE = self.registration.scope;
const SHELL = new URL('./index.html', SCOPE).href;
const urls = FILES.map((path) => new URL(path, SCOPE).href);
const ASSETS = new Set(urls);
const EXTRA = new Set([41,57,62,65,67,70,73,75,76,78,93,95,97,98,100,109,110,111,112,113,120,121,122,123,124,125,126,127,128,129,130].map((i) => urls[i]));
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
