// FixIt service worker: makes the site installable and keeps it usable on a weak connection.
// Pages are always fetched fresh from the network first, so a new deploy shows up straight away.
const VERSION = 'fixit-v1'
const OFFLINE = '/offline.html'

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll([OFFLINE, '/favicon.svg'])).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== location.origin || url.pathname.startsWith('/downloads/') || url.pathname === '/version.json') return

  // Pages: network first, then the last copy we saw, then the offline page
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone()
          caches.open(VERSION).then((c) => c.put('/', copy))
          return res
        })
        .catch(() => caches.match('/').then((r) => r || caches.match(OFFLINE))),
    )
    return
  }

  // Hashed JS/CSS bundles never change: cache first
  if (url.pathname.startsWith('/assets/')) {
    e.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) caches.open(VERSION).then((c) => c.put(req, res.clone()))
            return res
          }),
      ),
    )
    return
  }

  // Photos and icons: serve the cached copy straight away and refresh it in the background
  if (url.pathname.startsWith('/images/') || /\.(png|svg|webp|webmanifest)$/.test(url.pathname)) {
    e.respondWith(
      caches.open(VERSION).then((c) =>
        c.match(req).then((hit) => {
          const net = fetch(req)
            .then((res) => {
              if (res.ok) c.put(req, res.clone())
              return res
            })
            .catch(() => hit)
          return hit || net
        }),
      ),
    )
  }
})
