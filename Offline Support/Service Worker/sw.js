const CACHE_VERSION = "demo/v12";
const CACHE_FILES = [
  "./index.html",
  "./photo.png",
  "./style.css",
  "./scripts.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => {
      cache.addAll(CACHE_FILES);
    }),
  );
});

self.addEventListener("activate", (e) => {
    e.waitUntil(
        caches.keys().then((keysList)=>{
                
           return Promise.all(
            keysList.map((key)=>{
                if(key !== CACHE_VERSION){
                    return caches.delete(key)
                }
            })
           )
        })
    )
});
self.addEventListener("fetch", (e) => {
  //bestpractice to get offline things
  // 1. fetch from network and update the cache
  // 2. if not get from cache
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        //update the cache;
        const cloneData = res.clone();
        caches.open(CACHE_VERSION).then((cache) => {
          cache.put(e.request, cloneData);
        });

        // return same from network call success;
        return res;
      })
      //if not return from cache
      .catch(() => {
        return caches.match(e.request).then((file) => file);
      }),
  );
});
