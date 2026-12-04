// Retired: this site now redirects to the Cloudflare store.
// This worker clears the old cache and unregisters itself so visitors reach the new store.
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    try { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try { const cs = await self.clients.matchAll({ type: 'window' }); cs.forEach(c => c.navigate(c.url)); } catch (err) {}
  })());
});
self.addEventListener('fetch', () => {});
