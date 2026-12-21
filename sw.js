const CACHE = 'adacik-1c1a390645275035';
const FILES = ["./Nunito-OFL.txt","./Nunito.woff","./adacik-foley-03.mp3","./adacik-music-01.mp3","./adacik-music-02.mp3","./adacik-music-03.mp3","./adacik-music-04.mp3","./adacik-music-05.mp3","./adacik-music-06.mp3","./adacik-music-07.mp3","./adacik-music-08.mp3","./adacik-music-09.mp3","./adacik-music-10.mp3","./app-77FRG2EH.css","./app-YITNP722.js","./apple-adacik-5.png","./biome5.webp","./biome6.webp","./biome7.webp","./biome8.webp","./biome9.webp","./bridge-x.webp","./bridge-y.webp","./bridges-01.webp","./bridges-02.webp","./bridges-03.webp","./bridges-04.webp","./bridges-05.webp","./bridges-06.webp","./bridges-07.webp","./bridges-08.webp","./bridges-09.webp","./bridges-10.webp","./bridges-11.webp","./chunk-32JWY6YR.css","./chunk-4W4FW7KI.js","./chunk-FLGJPKFD.js","./chunk-FS6U3PNR.js","./chunk-H6OORCTA.css","./chunk-IORUSGEH.js","./chunk-KCTUZKSO.js","./chunk-L7NCYO3G.js","./chunk-NANGX4OU.js","./chunk-OH4QFME6.js","./chunk-OXJBG4CM.js","./chunk-PQQAIQHJ.js","./chunk-PR26OAND.js","./chunk-QAGPLH7K.js","./chunk-QUIJY76N.js","./chunk-SPYH7EQE.js","./chunk-SQE76S5B.js","./chunk-UOJMCN6F.js","./chunk-UPZDYYGH.js","./chunk-VS3M7G4G.js","./chunk-XIDNOYRK.js","./chunk-YOZVPPYL.js","./clouds.webp","./crown0.webp","./crown1.webp","./crown2.webp","./crown3.webp","./crown4.webp","./crown5.webp","./crown6.webp","./crown7.webp","./crown8.webp","./crown9.webp","./crownbud.webp","./deck-list.webp","./folk.webp","./gallery-ayaz.webp","./gallery-gokova.webp","./gallery-guz.webp","./gallery-kiraz.webp","./gallery-legend.webp","./gallery-papatya.webp","./gallery-village.webp","./garden-land.webp","./garden-props.webp","./hero.webp","./icon-5-192.png","./icon-5-512.png","./icon-mask-5.png","./icon.png","./index.html","./intro-5.webp","./life-gift.webp","./life-home.webp","./life-pet.webp","./life-profile.webp","./life-shop.webp","./manifest.webmanifest","./meadow0.webp","./meadow5.webp","./prize-art.webp","./puzzles-v1.bin","./regions-0.webp","./regions-1.webp","./regions-2.webp","./regions-3.webp","./regions-4.webp","./regions-5.webp","./regions-6.webp","./regions-7.webp","./regions-8.webp","./regions-9.webp","./route-atlas.webp","./route-dragon.webp","./route-filiz.webp","./route-map.webp","./route-path.webp","./route-plus.webp","./turf0.webp","./turf1.webp","./turf2.webp","./turf3.webp","./turf4.webp","./turf5.webp","./worlds-07.webp"];
const SCOPE = self.registration.scope;
const SHELL = new URL('./index.html', SCOPE).href;
const ASSETS = new Set(FILES.map((path) => new URL(path, SCOPE).href));
const TRACKS = new Set([...ASSETS].filter((url) => /\/adacik-music-\d{2}\.mp3$/.test(url)));
const inFlight = new Map();

// Music is optional. Cache one whole track after its first play without
// making the player wait for disk I/O or downloading unvisited worlds.
async function music(url) {
  let cache;
  try {
    cache = await caches.open(CACHE);
    const audio = await cache.match(url);
    if (audio) return { audio };
  } catch {
    /* Private mode can disable Cache Storage. */
  }
  const audio = await fetch(url, { cache: 'no-cache' });
  const type = audio.headers.get('Content-Type') || '';
  if (
    cache &&
    !audio.redirected &&
    audio.status === 200 &&
    /^audio\/|^application\/octet-stream/i.test(type)
  ) {
    const saving = cache.put(url, audio.clone()).catch(() => {});
    return { audio, saving };
  }
  return { audio };
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      // Music must not delay or prevent the offline game from installing.
      const cache = await caches.open(CACHE);
      const core = [...ASSETS].filter((url) => !TRACKS.has(url));
      await cache.addAll(core.map((url) => new Request(url, { cache: 'reload' })));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith('adacik-') && key !== CACHE)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(SCOPE)) return;
  const url = new URL(request.url);
  const root = new URL(SCOPE);
  if (
    request.mode === 'navigate' &&
    (url.pathname === root.pathname || url.pathname === new URL(SHELL).pathname)
  ) {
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
  } else if (TRACKS.has(request.url)) {
    // Web Audio uses complete files. Let the browser handle media range requests.
    if (request.headers.has('Range')) return;
    const key = request.url;
    if (!inFlight.has(key)) {
      const job = music(key);
      inFlight.set(key, job);
      event.waitUntil(
        job
          .then(
            (result) => result.saving,
            () => {}
          )
          .finally(() => inFlight.delete(key))
      );
    }
    event.respondWith(
      inFlight.get(key).then(
        (result) => result.audio.clone(),
        () => Response.error()
      )
    );
  } else if (ASSETS.has(request.url)) {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => (await cache.match(request)) || fetch(request))
    );
  }
});
