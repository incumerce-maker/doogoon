/* 두근 PWA 서비스워커 — 오프라인에서도 앱이 열립니다. */
const CACHE = "doogoon-v2.2.0-neighborhood";
const CACHE_PREFIX = "doogoon-";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./data.js",
  "./config.js",
  "./cloud.js",
  "./vendor/supabase.js",
  "./app.js",
  "./neighborhood.js",
  "./neighborhood.css",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];
const APP_PATHS = new Set(ASSETS.map((path) => new URL(path, self.registration.scope).pathname));

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !APP_PATHS.has(url.pathname)) return;
  e.respondWith(
    caches.open(CACHE).then((cache) => cache.match(req)).then((hit) => {
      if (hit) {
        fetch(req).then((res) => { if (res && res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone())); }).catch(() => {});
        return hit;
      }
      return fetch(req).then((res) => {
        if (res && res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
        return res;
      }).catch(() => req.mode === "navigate" ? caches.open(CACHE).then((cache) => cache.match("./index.html")) : Response.error());
    })
  );
});
