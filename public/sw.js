// Service worker: only shows an offline page when a page cannot be loaded.
// It caches nothing else, so readers always get fresh news.
const CACHE = "bn-offline-v2";
const OFFLINE = "/offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.add(OFFLINE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return; // images, scripts and ads go straight to the network
  event.respondWith(fetch(event.request).catch(() => caches.match(OFFLINE)));
});
