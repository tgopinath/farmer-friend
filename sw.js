// Offline: every page, guide and data file is precached on install, so the whole app (78 crop guides,
// recipes, drying materials, schemes, helplines, crop doctor) opens with no network after the first visit.
// Crop and recipe photos are warmed into the image cache in the background; other photos are cached as
// they are seen. The API (/api/) is never cached. tools/check-offline.mjs checks this list against index.html.
importScripts('sw-assets.js');
const SHELL = 'ff-shell-v17-live', IMG = 'ff-img-v2';
const FILES = ['./', 'index.html', 'kolam/tokens.css', 'styles.css', 'sections.css', 'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png',
  'images.js', 'media.js', 'media-inputs.js', 'images-local.js', 'videos.js', 'media-more-1.js', 'media-more-2.js', 'videos-more.js', 'captions-ta.js',
  'data-crops.js', 'data-crops-more-1.js', 'data-crops-more-2.js', 'data-crops-more-3.js', 'data-crops-more-4.js', 'data-compost.js', 'sources.js',
  'data-ta-crops-1.js', 'data-ta-crops-2.js', 'data-ta-compost.js', 'data-water.js', 'data-ta-water.js', 'data-dry.js', 'data-ta-dry.js', 'data-help.js',
  'lib/wx.js', 'lib/water.js', 'lib/dry.js', 'lib/attention.js', 'lib/farmstore.js', 'lib/doctor.js',
  'i18n.js', 'i18n-more.js', 'app.js', 'ui.js', 'views-water.js', 'views-dry.js', 'views-today.js', 'views-help.js', 'views-live.js', 'boot.js', 'geo-bridge.js'];
// Fonts and the Kolam app kits come from other sites; cached when they can be, never blocking install.
const EXTRA = ['https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,400;0,700;0,900;1,400&family=Noto+Sans+Tamil:wght@400..700&display=swap',
  'https://tgopinath.github.io/kolam-design-system/m3/kolam-m3.js', 'https://tgopinath.github.io/kolam-design-system/m3/kolam-m3.css',
  'https://tgopinath.github.io/kolam-design-system/ios/kolam-ios.css', 'https://tgopinath.github.io/kolam-design-system/ios/kolam-ios.js'];
const warm = (name, urls) => caches.open(name).then(c => Promise.all(urls.map(u => c.match(u).then(hit => hit || fetch(u).then(r => { if (r.ok) return c.put(u, r); }).catch(() => {})))));
self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => warm(SHELL, EXTRA)));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== IMG).map(k => caches.delete(k))))
  .then(() => self.clients.claim())
  .then(() => { warm(IMG, self.WARM_IMAGES || []); })));
// Offline fallback: the same file without its query string, and index.html for any page navigation.
const fromCache = req => caches.match(req).then(r => r || caches.match(req, { ignoreSearch: true }))
  .then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined))
  .then(r => r || Response.error());
// On a weak connection that hangs, give up on the network after 4 s and use the cache (if there is a copy).
const timedFetch = req => caches.match(req, { ignoreSearch: true }).then(have => !have ? fetch(req)
  : new Promise((ok, fail) => { const t = setTimeout(() => fail(new Error('slow')), 4000); fetch(req).then(r => { clearTimeout(t); ok(r); }, err => { clearTimeout(t); fail(err); }); }));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.pathname.startsWith('/api/')) return;
  if (u.pathname.includes('/img/')) {
    e.respondWith(caches.open(IMG).then(async c => (await c.match(e.request, { ignoreSearch: true })) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })));
  } else if (u.origin === location.origin || /fonts\.(googleapis|gstatic)\.com/.test(u.host) || (u.host === 'tgopinath.github.io' && /^\/kolam-design-system\/(m3|ios)\//.test(u.pathname))) {
    e.respondWith(timedFetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(SHELL).then(s => s.put(e.request, c)); } return r; }).catch(() => fromCache(e.request)));
  } else if (/inaturalist-open-data|static\.inaturalist/.test(u.host)) {
    e.respondWith(caches.open(IMG).then(async c => (await c.match(e.request)) || fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; })));
  }
});
