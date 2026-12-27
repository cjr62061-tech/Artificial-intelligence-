const CACHE = "ai-world-v1";
const FILE = [
  "/", "/index.html", "/b.png", "/css/style.css",
  "/js/config.js", "/js/library.js", "/js/apps.js", "/js/panel.js",
  "/js/navigation.js", "/js/drawer.js", "/js/ai.js",
  "/js/file-panel.js", "/js/setting.js",
];

self.addEventListener("install", e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILE)));
  self.skipWaiting();
});

self.addEventListener("activate", e=>{
  e.waitUntil(caches.keys().then(keys=>
    Promise.all(keys.filter(k=>k!=CACHE).map(k=>caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener("fetch", e=>{
  // Firebase wala hamesha net se, cache se nahi
  if(e.request.url.includes("firebase") ||
     e.request.url.includes("googleapis")) return;
  e.respondWith(
    fetch(e.request)
      .then(jawab=>{
        let copy = jawab.clone();
        caches.open(CACHE).then(c=>c.put(e.request, copy));
        return jawab;
      })
      .catch(()=>caches.match(e.request))
  );
});