/* 말뿌리 오프라인 지원: 앱 본체는 미리 저장, 사전(data/)은 한 번 본 것만 저장 */
const VER = "malppuri-202612271912";
const CORE = ["mobile.html", "app_data.js", "confuse.js", "study.js", "spell.js", "tale.js", "roots.js", "idioms.js", "fun.js", "toon2.js", "hide.js", "fonts/yethangul.woff2",
  "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VER).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // 앱 본체: 네트워크 먼저(새 버전 반영), 안 되면 저장본
  // 사전 데이터(data/): 저장본 먼저, 없으면 받아서 저장
  const isData = url.pathname.includes("/data/");
  e.respondWith(isData
    ? caches.match(e.request).then(r => r || fetch(e.request).then(res => { const cp = res.clone(); caches.open(VER).then(c => c.put(e.request, cp)); return res; }))
    : fetch(e.request).then(res => { const cp = res.clone(); caches.open(VER).then(c => c.put(e.request, cp)); return res; }).catch(() => caches.match(e.request)));
});
