/* Python Path service worker: offline app shell + cached Python engine. */
const VERSION = "730f5d1077";
const SHELL = "pp-shell-" + VERSION, RUNTIME = "pp-runtime-v1";
const FILES = ["./","index.html","catalog.js","launcher.js","sync-merge.js","manifest.webmanifest","courses/bash/course.js","courses/bash/curriculum.js","courses/bash/l0.js","courses/bash/l1.js","courses/bash/l2.js","courses/bash/l3.js","courses/bash/l4.js","courses/bash/l5.js","courses/bash/l6.js","courses/bash/l7.js","courses/c/course.js","courses/c/curriculum.js","courses/c/l0.js","courses/c/l1.js","courses/c/l2.js","courses/c/l3.js","courses/c/l4.js","courses/c/l5.js","courses/c/l6.js","courses/c/l7.js","courses/cpp/course.js","courses/cpp/curriculum.js","courses/cpp/l0.js","courses/cpp/l1.js","courses/cpp/l2.js","courses/cpp/l3.js","courses/cpp/l4.js","courses/cpp/l5.js","courses/cpp/l6.js","courses/cpp/l7.js","courses/go/course.js","courses/go/curriculum.js","courses/go/l0.js","courses/go/l1.js","courses/go/l2.js","courses/go/l3.js","courses/go/l4.js","courses/go/l5.js","courses/go/l6.js","courses/go/l7.js","courses/htmlcss/course.js","courses/htmlcss/curriculum.js","courses/htmlcss/l0.js","courses/htmlcss/l1.js","courses/htmlcss/l2.js","courses/htmlcss/l3.js","courses/htmlcss/l4.js","courses/htmlcss/l5.js","courses/htmlcss/l6.js","courses/htmlcss/l7.js","courses/java/course.js","courses/java/curriculum.js","courses/java/l0.js","courses/java/l1.js","courses/java/l2.js","courses/java/l3.js","courses/java/l4.js","courses/java/l5.js","courses/java/l6.js","courses/java/l7.js","courses/javascript/course.js","courses/javascript/curriculum.js","courses/javascript/l0.js","courses/javascript/l1.js","courses/javascript/l2.js","courses/javascript/l3.js","courses/javascript/l4.js","courses/javascript/l5.js","courses/javascript/l6.js","courses/javascript/l7.js","courses/php/course.js","courses/php/curriculum.js","courses/php/l0.js","courses/php/l1.js","courses/php/l2.js","courses/php/l3.js","courses/php/l4.js","courses/php/l5.js","courses/php/l6.js","courses/php/l7.js","courses/python/curriculum.js","courses/python/d0.js","courses/python/d1.js","courses/python/d2.js","courses/python/d3.js","courses/python/d4.js","courses/python/d5.js","courses/python/d6.js","courses/python/d7.js","courses/python/l0.js","courses/python/l1.js","courses/python/l2.js","courses/python/l3.js","courses/python/l4.js","courses/python/l5.js","courses/python/l6.js","courses/python/l7.js","courses/python/x0.js","courses/python/x1.js","courses/python/x2.js","courses/python/x3.js","courses/python/x4.js","courses/python/x5.js","courses/python/x6.js","courses/python/x7.js","courses/ruby/course.js","courses/ruby/curriculum.js","courses/ruby/l0.js","courses/ruby/l1.js","courses/ruby/l2.js","courses/ruby/l3.js","courses/ruby/l4.js","courses/ruby/l5.js","courses/ruby/l6.js","courses/ruby/l7.js","courses/rust/course.js","courses/rust/curriculum.js","courses/rust/l0.js","courses/rust/l1.js","courses/rust/l2.js","courses/rust/l3.js","courses/rust/l4.js","courses/rust/l5.js","courses/rust/l6.js","courses/rust/l7.js","courses/sql/course.js","courses/sql/curriculum.js","courses/sql/data.js","courses/sql/l0.js","courses/sql/l1.js","courses/sql/l2.js","courses/sql/l3.js","courses/sql/l4.js","courses/sql/l5.js","courses/sql/l6.js","courses/sql/l7.js","courses/typescript/course.js","courses/typescript/curriculum.js","courses/typescript/l0.js","courses/typescript/l1.js","courses/typescript/l2.js","courses/typescript/l3.js","courses/typescript/l4.js","courses/typescript/l5.js","courses/typescript/l6.js","courses/typescript/l7.js","runtimes/html-helpers.js","runtimes/js-core.js","runtimes/js-worker.js","runtimes/sql-core.js","runtimes/sql-worker.js","runtimes/ts-core.js","runtimes/ts-worker.js","icons/apple-touch-icon.png","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png"];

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
  if (url.origin === location.origin && url.pathname.includes("/api/")) return;   // accounts + sync always go to the network
  if (url.origin === location.origin) return e.respondWith(networkFirst(req));
  if (url.hostname === "cdn.jsdelivr.net" && (url.pathname.startsWith("/pyodide/") || url.pathname.startsWith("/npm/sql.js@") || url.pathname.startsWith("/npm/typescript@")) || (url.hostname === "unpkg.com" && url.pathname.startsWith("/typescript@"))) return e.respondWith(cacheFirst(req));
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") return e.respondWith(staleWhileRevalidate(req));
});
