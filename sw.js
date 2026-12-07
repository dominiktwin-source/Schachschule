// Offline-Cache. Programmdateien: erst Netz (für Updates), sonst Cache. Engine & Bilder: erst Cache.
const V = 'schachschule-v2';
const FILES = ['./', 'index.html', 'openings.js', 'puzzles.js', 'chess.js', 'pieces.css', 'stockfish.js', 'stockfish.wasm', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const FRESH = /(\/|index\.html|openings\.js|puzzles\.js|manifest\.webmanifest)$/;
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  const put = res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(req, cp)); } return res; };
  if (FRESH.test(url.pathname)) e.respondWith(fetch(req).then(put).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
  else e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(put)));
});
