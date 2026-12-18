const CACHE_FILES = [
  "./script.js",
  "./style.css",
  "./index.html",
  "./photo.png",
];
const latestVersion = "demo/test/2022";

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(latestVersion).then((cache) => {
      cache.addAll(CACHE_FILES);
    }),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  console.log("Activate event triggered");
  e.waitUntil(
    caches.keys().then((keysList) => {
      return Promise.all(
        keysList.map((key) => {
          if (key !== latestVersion) {
            return caches.delete(key);
          }
        }),
      );
    }),
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        // 1.if you are online get from server and update the cache;;;
        const resClone = res.clone();
        caches.open(latestVersion).then((cache) => {
          cache.put(e.request, resClone);
        });
        return res;
      })
      // 2.if not show from cache...
      .catch(() => {
        return caches.match(e.request).then((file) => {
          return file;
        });
      }),
  );
});
