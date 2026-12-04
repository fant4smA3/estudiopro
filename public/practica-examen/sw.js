// Service worker de Práctica de Examen: guarda la app para usarla sin internet.
// Los datos (Firestore o el navegador) no pasan por aquí: solo la página, sus íconos y las librerías.
const CACHE = 'practica-examen-v3';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const CDN = /(^|\.)gstatic\.com$|^cdnjs\.cloudflare\.com$|^fonts\.googleapis\.com$/;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith('practica-examen-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const put = (req, res) => { if (res && (res.ok || res.type === 'opaque')) { const c = res.clone(); caches.open(CACHE).then((ca) => ca.put(req, c)); } return res; };

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  const same = u.origin === self.location.origin;
  if (!same && !CDN.test(u.hostname)) return; // Firestore, Google y todo lo demás van directo a la red
  // La página y la configuración: primero la red (para recibir actualizaciones), si no hay conexión, la copia guardada.
  if (same && (req.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('index.html') || u.pathname.endsWith('firebase-config.json'))) {
    e.respondWith(fetch(req).then((r) => put(req, r)).catch(() => caches.match(req).then((m) => m || caches.match('index.html'))));
    return;
  }
  // Íconos, banco de demostración y librerías: primero la copia guardada.
  e.respondWith(caches.match(req).then((m) => m || fetch(req).then((r) => put(req, r))));
});
