/* sw.js — KB-Coach Pro: Offline-Support + sauberer Update-Mechanismus.
   Strategie:
   - HTML/Navigation: NETWORK-FIRST  → neue Deploys greifen sofort, offline
     fällt es auf die zwischengespeicherte index.html zurück.
   - Gemini-API: NIE cachen          → KI-Antworten immer live.
   - Alles andere (App-Shell, lokale Libs, Fonts): STALE-WHILE-REVALIDATE →
     blitzschnell + nach dem ersten Laden offline verfügbar.
   Bei Code-Änderungen die Cache-Version unten hochzählen (z. B. -v2). */
const CACHE = 'kb-coach-pro-v2';
const SHELL = [
  './', 'index.html', 'manifest.json',
  'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  // Lokal gebündelte Libs (kein CDN) → 100% Offline ab dem ersten Start:
  'vendor/tailwind.js',
  'vendor/fontawesome/css/all.min.css',
  'vendor/fontawesome/webfonts/fa-solid-900.woff2',
  'vendor/fonts/inter-variable.woff2',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting()) // einzelne fehlende Datei darf Install nicht killen
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (e) => {
  if (e.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (_) { return; }

  // KI-Endpoint immer live durchlassen (nie cachen).
  if (url.hostname === 'generativelanguage.googleapis.com') return;

  // HTML-Dokumente: network-first, damit Updates sofort sichtbar sind.
  const accept = req.headers.get('accept') || '';
  if (req.mode === 'navigate' || accept.includes('text/html')) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('index.html', copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match('index.html').then((c) => c || caches.match('./')))
    );
    return;
  }

  // Rest: stale-while-revalidate.
  e.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
