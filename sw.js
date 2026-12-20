/* ============================================================
   Mimi's Little World — offline service worker
   - pages: network first (always fresh), cached copy when offline
   - assets: cache first, refreshed in the background
   Bump CACHE_VERSION when the shell changes a lot.
   ============================================================ */
const CACHE_VERSION = "mimi-world-v1";
const SHELL = [
  "./", "index.html", "404.html", "style.css", "script.js", "data.js",
  "manifest.webmanifest", "og-image.png",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png",
  "apartment.html", "books.html", "cats.html", "clothing.html", "crafts.html", "diet.html",
  "edit.html", "edit.js", "forever.html", "fridge.html", "gallery.html", "guestbook.html",
  "gym.html", "hobbies.html", "journal.html", "routine.html", "shopping.html", "travels.html", "watching.html"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

  const isPage = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");
  if (isPage) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then(cache => cache.put(req, copy));
          }
          return res;
        })
        .catch(async () =>
          (await caches.match(req)) ||
          (await caches.match("404.html")) ||
          (await caches.match("index.html"))
        )
    );
    return;
  }

  // assets: serve cached instantly, refresh in the background
  event.respondWith(
    caches.match(req).then(hit => {
      const network = fetch(req)
        .then(res => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then(cache => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => hit);
      return hit || network;
    })
  );
});
