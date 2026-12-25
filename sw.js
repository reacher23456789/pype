const NAME = 'bridge-v1';
const FILES = ['./', 'index.html',
  'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js',
  'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
// Use the saved copy first, so the site opens without data
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request))));
