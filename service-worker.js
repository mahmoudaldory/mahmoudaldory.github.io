
const CACHE_NAME = "deutsch-lernen-v5";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./words.js",
    "./verbs.js",
    "./grammar.js",
    "./manifest.json",
    "./icons/icon-192.png",
    "./icons/icon-512.png"
];

// تثبيت الإصدار الجديد
self.addEventListener("install", function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function (cache) {
                return cache.addAll(FILES_TO_CACHE);
            })
            .then(function () {
                return self.skipWaiting();
            })
    );
});

// تفعيل الإصدار الجديد وحذف الكاش القديم
self.addEventListener("activate", function (event) {
    event.waitUntil(
        caches.keys().then(function (cacheNames) {
            return Promise.all(
                cacheNames.map(function (cacheName) {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(function () {
            return self.clients.claim();
        })
    );
});

// تحميل النسخة الأحدث من الملفات
self.addEventListener("fetch", function (event) {
    if (event.request.method !== "GET") return;

    const url = new URL(event.request.url);

    if (url.origin !== self.location.origin) return;

    event.respondWith(
        fetch(event.request).then(function (response) {
            if (response && response.ok) {
                const copy = response.clone();

                caches.open(CACHE_NAME).then(function (cache) {
                    cache.put(event.request, copy);
                });
            }

            return response;
        }).catch(function () {
            return caches.match(event.request);
        })
    );
});
