// Video Jamming: service worker ringkas. Sentiasa ambil dari rangkaian (tanpa cache HTTP untuk halaman) supaya versi terbaru terus dibuka.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.mode === 'navigate') e.respondWith(fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).catch(() => fetch(r)));
  else e.respondWith(fetch(r));
});
