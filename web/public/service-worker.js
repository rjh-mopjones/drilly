/* Drilly offline service worker.
 *
 * Hand-rolled (no Workbox) so it survives Expo Web's hashed-bundle
 * export without a build step. Strategy:
 *
 *  - App shell (navigations) → network-first, fall back to cached
 *    /index.html so deep links work offline.
 *  - Content (markdown + manifest.json) → network-first so an online
 *    launch is always fresh, offline falls back to the last cached copy.
 *  - Everything else same-origin (the content-hashed JS/CSS/img bundle,
 *    favicon) → cache-first; hashed names make this safe forever.
 *  - Mermaid CDN script → cache-first so diagrams render offline.
 *
 * Cache Storage is durable — unlike the Android WebView HTTP cache it is
 * not evicted under memory pressure — so once a page has been visited
 * online, it stays available offline. Open the app online once and the
 * whole site is cached.
 *
 * To force every client to re-cache after a breaking change, bump
 * CACHE_VERSION — the old cache is deleted on activate. Activation only
 * follows a COMPLETE shell install (see below), so a bump can never leave a
 * client with the shell's HTML but not the bundle it references.
 */

const CACHE_VERSION = "v43";
const CACHE = `drilly-${CACHE_VERSION}`;

// The content-hashed JS/CSS the shell HTML references. scripts/build-web.sh
// replaces the placeholder with the real paths read from dist/index.html;
// without them a cached index.html loads a bundle that is not cached and
// the app is a blank page offline.
const SHELL_ASSETS = __SHELL_ASSETS__;

const MERMAID_CDN =
  "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js";

// Self-hosted JetBrains Mono (code font). Precached so code blocks render
// in the right font offline, not just after a runtime fetch.
const FONT_URLS = [
  "/fonts/jetbrains-mono-400-normal.woff2",
  "/fonts/jetbrains-mono-700-normal.woff2",
  "/fonts/jetbrains-mono-400-italic.woff2",
];

// Same-origin content to seed at install time (best-effort, see install).
const CONTENT_URLS = [
  "/manifest.json",
  "/patterns.md",
  "/neetcode-250.md",
  "/java-interview-primer.md",
  "/go-interview-primer.md",
  "/rust-interview-primer.md",
  "/python-interview-primer.md",
  "/kotlin-interview-primer.md",
  "/postgres-interview-primer.md",
  "/db-theory-primer.md",
  "/sql-patterns-primer.md",
  "/csharp-interview-primer.md",
  "/ai-engineering-primer.md",
  "/sql-postgres-cheatsheet.html",
  "/java-cheatsheet.html",
  "/csharp-cheatsheet.html",
  "/system-design-cheatsheet.html",
  "/finance-domain-cheatsheet.html",
  "/system-design-patterns-primer.md",
  "/dsa-patterns-primer.md",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // The shell is all-or-nothing: if any part fails the install rejects,
      // the previous worker and its cache stay live, and the browser retries
      // next time. A half-cached shell is worse than an old complete one.
      await cache.addAll(
        ["/", "/index.html", ...SHELL_ASSETS, ...FONT_URLS].map(
          (u) => new Request(u, { cache: "reload" }),
        ),
      );
      // Content is best-effort: a single 404 must not block the shell.
      await Promise.allSettled([
        ...CONTENT_URLS.map((u) =>
          cache.add(new Request(u, { cache: "reload" })),
        ),
        cache.add(new Request(MERMAID_CDN, { mode: "no-cors" })),
      ]);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  );
});

function isContent(url) {
  return url.pathname.endsWith(".md") || url.pathname === "/manifest.json";
}

async function networkFirst(request, fallbackKey) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(request);
    if (fresh && fresh.status === 200) {
      cache.put(fallbackKey || request, fresh.clone());
    }
    return fresh;
  } catch {
    const cached = await cache.match(fallbackKey || request);
    return cached || Response.error();
  }
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  try {
    const res = await fetch(request);
    if (res && (res.status === 200 || res.type === "opaque")) {
      const cache = await caches.open(CACHE);
      cache.put(request, res.clone());
    }
    return res;
  } catch {
    return cached || Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // The API is never cached. It is same-origin and has no file extension, so
  // without this it falls through to cacheFirst below: a device's first sync
  // lookup gets stored, and every later sync on that device re-reads its own
  // stale answer instead of the network — so it silently pulls nothing and the
  // two devices never converge. Offline, letting this reject is correct; the
  // caller treats a failed sync as a failed sync.
  if (url.origin === self.location.origin && url.pathname.startsWith("/api/")) {
    return;
  }

  // Vercel's own endpoints (the Web Analytics script) are never cached: the
  // platform updates them, and cacheFirst below would pin the first copy.
  // Offline the script fails to load and nothing is counted, which is correct.
  if (url.origin === self.location.origin && url.pathname.startsWith("/_vercel/")) {
    return;
  }

  // SPA navigations → network-first, cached shell offline. But a real
  // standalone HTML file (e.g. the printable cheat sheet) must serve ITSELF,
  // never the SPA shell — so don't use the /index.html fallback key for it
  // (that would also poison the shell cache with the file's response).
  if (req.mode === "navigate") {
    const isStandaloneHtml =
      url.origin === self.location.origin &&
      url.pathname.endsWith(".html") &&
      url.pathname !== "/index.html";
    event.respondWith(networkFirst(req, isStandaloneHtml ? undefined : "/index.html"));
    return;
  }

  // Markdown + manifest → network-first (fresh online, cached offline).
  if (url.origin === self.location.origin && isContent(url)) {
    event.respondWith(networkFirst(req));
    return;
  }

  // Hashed assets + mermaid CDN → cache-first.
  event.respondWith(cacheFirst(req));
});
