// sw.js
// キャッシュ処理を行わず、全てのリクエストをネットワークに通過させる最小構成
self.addEventListener('fetch', function(event) {
  event.respondWith(fetch(event.request));
});

// インストールとアクティベーションを即座に完了させる
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});