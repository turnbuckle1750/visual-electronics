// Always fetches the newest version when online, and uses the saved copy when offline.
const CACHE = "visual-electronics";
const FILES = ["./", "ohms-law.html", "led-resistor.html", "voltage-divider.html", "series-parallel.html", "rc-circuit.html", "rc-filter.html", "transistor.html", "amplifier.html", "privacy.html",
  "manifest.json", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(e.request.url, { cache: "no-cache" });
      if (response.ok) await cache.put(e.request.url, response.clone());
      return response;
    } catch {
      return (await cache.match(e.request.url, { ignoreSearch: true })) || Response.error();
    }
  })());
});