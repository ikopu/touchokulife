// 当直ライフ: オフラインでも起動できるように、最初に開いたときゲームを保存しておく
const CACHE = 'touchoku-life-38097cf632';
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// ネットにつながるときは新しい版を取りにいき、つながらないときは保存した版で起動する
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.headers.has('range') || new URL(e.request.url).pathname.includes('/bgm/')) return; // 曲はブラウザにそのまま読ませる
  e.respondWith(fetch(e.request).then(r => { if (r.status === 200) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)).catch(() => {}); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
