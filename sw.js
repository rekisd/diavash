const CACHE_NAME = 'diavash-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Network-first ώστε να παίρνεις πάντα τα πιο πρόσφατα δεδομένα από το Supabase
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});

self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : { title: 'ΔΙΑΒΑΣΗ', body: 'Νέα ειδοποίηση' };
  event.waitUntil(
    self.registration.showNotification(data.title || 'ΔΙΑΒΑΣΗ', {
      body: data.body || '',
      icon: 'https://via.placeholder.com/192x192/ea580c/ffffff?text=%CE%94%CE%92'
    })
  );
});
