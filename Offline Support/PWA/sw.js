const CACHE_FILES = ["./index.html", "./script.js"];
const CACHE_KEYS = "demo/pwa/v100";
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_KEYS).then((cache) => {
      cache.addAll(CACHE_FILES);
    }),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keysList) => {
      return Promise.all(
        keysList.map((key) => {
          if (key !== CACHE_KEYS) {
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
        // 1.fetch from network and update the cache;
        const resCloned = res.clone();
        caches.open(CACHE_KEYS).then((cache) => {
          cache.put(e.request, resCloned);
        });

        // return the response;
        return res;
      })
      .catch(() => {
        //2.match that particular request and return the file;
        caches.match(e.request).then((file) => file);
      }),
  );
});
