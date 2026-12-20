// 디자인 파일(CSS, JS, 이미지)만 저장한다.
// 로그인 정보나 할 일이 휴대폰에 남지 않도록 페이지와 /api/ 응답은 저장하지 않는다.
const CACHE = 'haroohanleaf-v1';
const ASSET = /\.(css|js|png|svg|ico|webmanifest)$/;

const OFFLINE_PAGE = `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>인터넷 연결 없음 - 하루한잎</title>
    <style>
        body { margin: 0; min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; background: #eff2eb; color: #2c4225; font-family: -apple-system, "Segoe UI", Roboto, sans-serif; text-align: center; }
        h1 { font-size: 20px; margin: 0; }
        p { margin: 0; }
        button { margin-top: 12px; padding: 14px 28px; border: 0; border-radius: 16px; background: #5a7d4a; color: #fff; font: inherit; font-weight: 700; }
    </style>
</head>
<body>
    <img src="/assets/favicon-192.png" alt="" width="128" height="128">
    <h1>인터넷에 연결되어 있지 않아요</h1>
    <p>연결한 뒤 다시 시도해 주세요.</p>
    <button onclick="location.reload()">다시 시도</button>
</body>
</html>`;

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE).then((cache) => cache.add('/assets/favicon-192.png')).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);
    if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

    if (request.mode === 'navigate') {
        event.respondWith(fetch(request).catch(() => new Response(OFFLINE_PAGE, {
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
        })));
        return;
    }

    // 인터넷이 되면 항상 최신 파일을 쓰고, 안 될 때만 저장해 둔 파일을 쓴다
    if (ASSET.test(url.pathname)) {
        event.respondWith(
            fetch(request).then((response) => {
                if (response.ok) {
                    const copy = response.clone();
                    event.waitUntil(caches.open(CACHE).then((cache) => cache.put(request, copy)));
                }
                return response;
            }).catch(async () => (await caches.match(request)) || Response.error())
        );
    }
});
