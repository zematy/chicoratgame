/* Guarda el juego en el dispositivo para que funcione sin internet.
   Si cambias un audio, una letra o un ícono, sube el número de VERSION. */
const VERSION = 'batalla-1';
const ARCHIVOS = ['./', 'index.html', 'qrcode.js', 'manifest.webmanifest',
  'audio/musica-fondo.mp3', 'audio/musica-final.mp3', 'audio/miaus.mp3',
  'fonts/titan-one-400.woff2', 'fonts/baloo2-600.woff2', 'fonts/baloo2-800.woff2',
  'icons/icono-192.png', 'icons/icono-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('batalla-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  if (e.request.mode === 'navigate') {
    /* La página: primero internet (hasta 4 s), si no la copia guardada */
    const red = fetch(e.request).then(r => {
      if (r.ok) { const copia = r.clone(); caches.open(VERSION).then(c => c.put('./', copia)); }
      return r;
    });
    const espera = new Promise((_, no) => setTimeout(no, 4000));
    e.respondWith(Promise.race([red, espera]).catch(() => caches.match('./').then(r => r || red)));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
