/* Python Path service worker: offline app shell + cached Python engine. */
const VERSION = "c04cb85221";
const SHELL = "pp-shell-" + VERSION, RUNTIME = "pp-runtime-v1";
const FILES = ["./","index.html","manifest.webmanifest","levels/curriculum.js","levels/d0.js","levels/d1.js","levels/d2.js","levels/d3.js","levels/d4.js","levels/d5.js","levels/d6.js","levels/d7.js","levels/l0.js","levels/l1.js","levels/l2.js","levels/l3.js","levels/l4.js","levels/l5.js","levels/l6.js","levels/l7.js","levels/x0.js","levels/x1.js","levels/x2.js","levels/x3.js","levels/x4.js","levels/x5.js","levels/x6.js","levels/x7.js","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("pp-shell-") && k !== SHELL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const okToCache = r => r && (r.ok || r.type === "opaque");

// App files: try the network first so updates arrive; fall back to the cache offline.
async function networkFirst(req) {
  const cache = await caches.open(SHELL);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch (err) {
    return (await cache.match(req, {ignoreSearch: true})) || (req.mode === "navigate" ? cache.match("./index.html") : Response.error());
  }
}
// Python engine (versioned URLs that never change): cache first.
async function cacheFirst(req) {
  const cache = await caches.open(RUNTIME);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (okToCache(res)) cache.put(req, res.clone());
  return res;
}
// Fonts: serve cached copy, refresh in the background.
async function staleWhileRevalidate(req) {
  const cache = await caches.open(RUNTIME);
  const hit = await cache.match(req);
  const net = fetch(req).then(res => { if (okToCache(res)) cache.put(req, res.clone()); return res; }).catch(() => hit);
  return hit || net;
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) return e.respondWith(networkFirst(req));
  if (url.hostname === "cdn.jsdelivr.net" && url.pathname.startsWith("/pyodide/")) return e.respondWith(cacheFirst(req));
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") return e.respondWith(staleWhileRevalidate(req));
});
