const CACHE = "lai-shell-v6";
const SHELL = [
    "/",
    "/manifest.webmanifest",
    "/favicon.ico",
    "/web-app-manifest-192x192.png",
    "/web-app-manifest-512x512.png",
];
self.addEventListener("install", (event) => {
    event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
    self.skipWaiting();
});
self.addEventListener("activate", (event) =>
    event.waitUntil(
        Promise.all([
            caches
                .keys()
                .then((keys) =>
                    Promise.all(
                        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)),
                    ),
                ),
            self.clients.claim(),
        ]),
    ),
);
self.addEventListener("fetch", (event) => {
    const url = new URL(event.request.url);
    if (
        event.request.method !== "GET" ||
        url.origin !== self.location.origin ||
        url.pathname.startsWith("/api/")
    )
        return;

    if (event.request.mode === "navigate") {
        event.respondWith(fetch(event.request).catch(() => caches.match("/")));
        return;
    }

    if (["font", "image", "script", "style"].includes(event.request.destination)) {
        // Files under /_next/static have a content hash in their name, so a cached
        // copy can never be out of date. Everything else (photos, /_next/image,
        // other assets) keeps its URL when its content changes, so ask the network
        // first and use the cache only when offline. Cache-first here once kept
        // showing replaced photos.
        event.respondWith(
            url.pathname.startsWith("/_next/static/") ? cacheFirst(event) : networkFirst(event),
        );
    }
});

function store(event, response) {
    if (response.ok && response.type === "basic") {
        // Clone now: once the response is handed to the page its body is used up.
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE).then((cache) => cache.put(event.request, copy)));
    }
    return response;
}

function cacheFirst(event) {
    return caches
        .match(event.request)
        .then(
            (cached) => cached || fetch(event.request).then((response) => store(event, response)),
        );
}

function networkFirst(event) {
    return fetch(event.request)
        .then((response) => store(event, response))
        .catch(() => caches.match(event.request).then((cached) => cached || Response.error()));
}
