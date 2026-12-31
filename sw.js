// Harness Mostra: funziona anche senza rete. Con la rete prende sempre la versione piu' nuova; senza, usa quella salvata.
// L'elenco dei file e il nome della cache li scrive tools/mostra.mjs a ogni compilazione.
const CACHE = 'hm-1sb32d0', FILES = ["./","app.js","c-2RAFDZST.js","c-3DCGZS3O.js","c-3SO2UCFZ.js","c-AFTWWBTD.js","c-FJJS7LYD.js","c-J2ITB2ZE.js","c-TXKNUYV4.js","c-VHNSBD2M.js","c-XPYEDDZK.js","c-ZN6VRQ3S.js","icon-192.png","icon-512.png","icon-maskable.png","index.html","manifest.webmanifest","style.css"];
const hashed = u => /\/c-[A-Za-z0-9_-]+\.js$/.test(u.pathname); // pezzi con il nome a hash: non cambiano mai, si prendono dalla cache
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (hashed(u)) { e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); return res; }))); return; }
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); return res; }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
});
