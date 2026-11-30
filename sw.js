// Video Jamming: service worker ringkas. Sentiasa ambil dari rangkaian supaya kemas kini terus sampai.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request)); });
