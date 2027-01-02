/* 말뿌리 오프라인 지원
   - 앱 본체(CORE): 새 판을 올릴 때마다 한 벌을 통째로 저장한다. 연결되면 늘 새 파일을 받고, 끊기거나 느리면 저장본을 쓴다.
   - 사전(data/): 수백 MB라 미리 받지 않고 한 번 본 조각만 저장한다. 새 판이 되어도 본 말은 남고, 연결되면 새 자료로 바뀐다.
   - 구글 글꼴: 한 번 쓴 것만 저장한다. */
const VER = "malppuri-202612312330";
const SEEN = "malppuri-seen", FONTS = "malppuri-fonts";
const CORE = ["index.html", "mobile.html", "privacy.html", "app_data.js", "confuse.js", "study.js", "spell.js", "tale.js", "roots.js", "idioms.js", "fun.js", "toon2.js", "hide.js", "data/meta.js", "fonts/yethangul.woff2",
  "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
const WAIT = 3000;                                   // 이만큼 기다려도 답이 없으면 저장본을 쓴다
const MAX = {"data/s/":150, "data/i/":600, "":300};  // 저장할 조각 수(넘으면 먼저 저장한 것부터 지움)
const ROOT = new URL("./", location.href).href;
const good = r => r && r.status === 200 && !r.redirected;
/* 공용 와이파이 로그인 화면 같은 것이 사전 조각으로 저장되지 않게 한다 */
const goodJS = r => good(r) && !/html/.test(r.headers.get("content-type") || "");

self.addEventListener("install", e => e.waitUntil((async () => {
  /* 새 판으로 바꿀 때는 주소에 판 번호를 붙여, 중간 서버에 남은 예전 파일을 받지 않게 한다 */
  const up = !!self.registration.active, c = await caches.open(VER);
  await Promise.all(CORE.map(async f => {
    const r = await fetch(up ? `${f}?v=${VER}` : f, {cache:"no-cache"});
    if (!good(r)) throw new Error(f);
    await c.put(f, r);
  }));
  await self.skipWaiting();
})()));

self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) {
    if (!k.startsWith("malppuri-") || [VER, SEEN, FONTS].includes(k)) continue;
    try { await keepSeen(k); } catch (x) {}
    await caches.delete(k);
  }
  await self.clients.claim();
})()));
/* 예전 방식은 본 말을 앱 본체와 함께 저장했다. 지우기 전에 본 말만 옮긴다 */
async function keepSeen(name){
  const old = await caches.open(name), c = await caches.open(SEEN);
  for (const q of await old.keys()) {
    const f = q.url.slice(ROOT.length).split("?")[0];
    if (!f.startsWith("data/") || CORE.includes(f) || await c.match(f, {ignoreSearch:true})) continue;
    const r = await old.match(q);
    if (goodJS(r)) await c.put(`${f}?v=old`, r);
  }
  await trim(c, "data/s/"); await trim(c, "data/i/");
}
async function trim(c, dir){
  const ks = (await c.keys()).filter(q => !dir || q.url.startsWith(ROOT + dir));
  await Promise.all(ks.slice(0, Math.max(0, ks.length - MAX[dir])).map(q => c.delete(q)));
}
/* 받기를 WAIT만큼 기다리고, 늦거나 실패하면 저장본. 저장본이 없으면 끝까지 기다린다 */
async function orSaved(net, saved, onSaved){
  let t; const late = new Promise(res => { t = setTimeout(res, WAIT); });
  const r = await Promise.race([net.catch(() => null), late]); clearTimeout(t);
  if (r) return r;
  const s = await saved();
  if (s) { if (onSaved) onSaved(); return s; }
  return net;
}

const offline = new Set();   // 저장본으로 연 화면: 딸린 파일도 저장본으로 주어 새 판과 섞이지 않게 한다
function core(e, f){
  const saved = async () => (await caches.open(VER)).match(f), id = e.resultingClientId || e.clientId;
  if (e.request.mode !== "navigate" && offline.has(id)) return saved().then(r => r || fetch(e.request));
  const net = fetch(e.request, {cache:"no-cache"}).then(r => { if (r.status >= 400) throw new Error(r.status); return r; });
  return orSaved(net, saved, () => { if (id) offline.add(id); });
}
async function saveSeen(f, r){
  const c = await caches.open(SEEN);
  await c.delete(f, {ignoreSearch:true}); await c.put(`${f}?v=${VER}`, r);
  const dir = f.slice(0, 7); if (MAX[dir]) await trim(c, dir);
}
async function seen(e, f, hold){
  const c = await caches.open(SEEN), now = await c.match(`${f}?v=${VER}`);
  if (now) return now;
  const net = fetch(f, {cache:"no-cache"}).then(r => { if (goodJS(r)) hold(saveSeen(f, r.clone())); else if (r.status !== 404) throw new Error(r.status); return r; });
  return orSaved(net, () => c.match(f, {ignoreSearch:true}));
}
async function font(url, hold){
  const c = await caches.open(FONTS), old = await c.match(url), css = url.includes("googleapis");
  if (old && !css) return old;
  const net = fetch(url, {mode:"cors", credentials:"omit"}).then(r => { if (good(r)) hold(c.put(url, r.clone()).then(() => trim(c, ""))); return r; });
  if (old) { hold(net); return old; }
  return css ? orSaved(net, async () => new Response("", {headers:{"content-type":"text/css"}})) : net;
}

/* 답을 준 뒤에도 저장이 끝날 때까지 서비스 워커를 살려 둔다 */
function answer(e, make){
  const jobs = []; let end; e.waitUntil(new Promise(res => { end = res; }));
  const r = make(p => jobs.push(p.catch(() => {})));
  r.catch(() => {}).then(async () => { for (let i = 0; i < jobs.length; i++) await jobs[i]; end(); });
  e.respondWith(r);
}
const isFont = u => /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u);
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = e.request.url.split("#")[0];
  if (isFont(url)) return answer(e, hold => font(url, hold));
  if (!url.startsWith(ROOT)) return;
  const f = url.slice(ROOT.length).split("?")[0] || "index.html";
  if (CORE.includes(f)) e.respondWith(core(e, f));
  else if (f.startsWith("data/")) answer(e, hold => seen(e, f, hold));
});
/* 첫 방문에서는 서비스 워커가 켜지기 전에 사전 조각과 글꼴을 이미 받았으므로, 화면이 알려 준 것을 저장한다 */
self.addEventListener("message", e => {
  if (!e.data || !Array.isArray(e.data.seen)) return;
  e.waitUntil(Promise.all(e.data.seen.map(async u => {
    try {
      if (isFont(u)) { const c = await caches.open(FONTS); if (!await c.match(u)) { const r = await fetch(u, {mode:"cors", credentials:"omit"}); if (good(r)) await c.put(u, r); } return; }
      const f = u.startsWith(ROOT + "data/") ? u.slice(ROOT.length).split("?")[0] : "";
      if (!f || CORE.includes(f)) return;
      if (await (await caches.open(SEEN)).match(`${f}?v=${VER}`)) return;
      const r = await fetch(f); if (goodJS(r)) await saveSeen(f, r);
    } catch (x) {}
  })));
});
