const CACHE_NAME = 'prashasakiy-v1';
const ASSETS = ['./index.html', './manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

// Offline queue for form submissions
const QUEUE_KEY = 'offline-queue';

self.addEventListener('fetch', e => {
  if (e.request.method === 'POST') return; // Let POST go through
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});

// Background sync for offline submissions
self.addEventListener('sync', e => {
  if (e.tag === 'sync-forms') {
    e.waitUntil(syncOfflineForms());
  }
});

async function syncOfflineForms() {
  // Handled in main thread via localStorage
}
