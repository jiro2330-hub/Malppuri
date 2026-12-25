/* ═══════════════════════════════════════════════════════════
   말뿌리 — 학습 엔진
   · 간격 복습(1·3·7·14·30일)  · 학습 기록(읽은 이야기·본 이야기·연속 학습일)
   · 퀴즈 유형: 뜻 / 단어 / 옛말 / 뿌리 / 한자 / 문해력 함정 / 헷갈리는 말
   · 이야기 대사 글로 보기
   기록은 이 기기의 브라우저(localStorage)에만 저장된다.
   ═══════════════════════════════════════════════════════════ */
const STUDY = (() => {
  const KEY = "malppuri-study", INT = [0, 1, 3, 7, 14, 30];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const pad = n => String(n).padStart(2, "0");
  const dstr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => dstr(new Date());
  const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return dstr(d); };
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { S = null; }
  if (!S || typeof S !== "object") S = {};
  S.box = S.box || {}; S.due = S.due || {}; S.seen = S.seen || {}; S.days = S.days || []; S.tally = S.tally || {ok:0, no:0};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const markDay = () => { const t = today(); if (!S.days.includes(t)) { S.days.push(t); S.days = S.days.slice(-400); } };

  /* ── 기록 ── */
  function record(id, ok) {
    const b = ok ? Math.min((S.box[id] || 0) + 1, 5) : 1;
    S.box[id] = b; S.due[id] = addDays(ok ? INT[b] : 1);
    S.tally[ok ? "ok" : "no"]++; markDay(); save();
  }
  function enroll(id) { if (!S.due[id]) { S.box[id] = 0; S.due[id] = addDays(1); save(); } }
  function seen(kind, w) { const k = kind + ":" + w; if (!S.seen[k]) S.seen[k] = today(); markDay(); save(); }
  const dueIds = () => { const t = today(); return Object.keys(S.due).filter(id => S.due[id] <= t); };
  function streak() {
    const set = new Set(S.days); let n = 0; const d = new Date();
    if (!set.has(dstr(d))) d.setDate(d.getDate() - 1);
    while (set.has(dstr(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  const seenCount = kind => Object.keys(S.seen).filter(k => k.startsWith(kind + ":")).length;

  /* ── 문제 만들기 ── */
  const W = () => (typeof WORDS !== "undefined" ? WORDS.filter(w => w.col !== "place") : []);   // 땅 이름은 문제로 내지 않는다
  const CF = () => (typeof CONFUSE !== "undefined" ? CONFUSE : []);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (arr, n, not) => shuffle(arr.filter(x => !not.includes(x))).slice(0, n);
  const firstSent = s => (String(s).split(/(?<=다\.)\s/)[0] || s);
  const mask = (s, w) => { let t = s; const base = w.w.replace(/다$/, ""); for (const k of [w.w, base].concat(w.w.split(" / "))) if (k && k.length > 1) t = t.split(k).join("○○"); return t; };
  const hasOld = w => w.steps && w.steps.length > 1 && w.steps[0][1] && w.steps[0][1] !== w.w && !/^[一-鿿()\s]+$/.test(w.steps[0][1]) && /[0-9]세기|옛말|조선|고려/.test(w.steps[0][0]);
  const hanjaParts = w => (w.parts || []).filter(p => p[0] && /^[一-鿿]$/.test(p[0]));
  const TYPES = {
    meaning: {label:"단어 → 뜻", ok: w => !!w.short},
    word:    {label:"뜻 → 단어", ok: w => !!w.short},
    old:     {label:"옛말 맞히기", ok: hasOld},
    root:    {label:"뿌리 고르기", ok: w => !!w.origin},
    hanja:   {label:"한자 고르기", ok: w => hanjaParts(w).length > 0},
    trap:    {label:"문해력 함정", ok: w => w.col === "trap" && !!w.short}
  };
  function makeQ(type, w, partIdx) {
    const all = W();
    if (type === "meaning" || type === "trap") {
      const others = pick(all.map(x => x.short), 3, [w.short]);
      const opts = shuffle([w.short, ...others]);
      return {id:`w:${w.w}:${type}`, type, q:`‘${w.w}’의 뜻은?`, opts, ans:opts.indexOf(w.short), explain:w.origin, word:w.w};
    }
    if (type === "word") {
      const others = pick(all.map(x => x.w), 3, [w.w]);
      const opts = shuffle([w.w, ...others]);
      return {id:`w:${w.w}:word`, type, q:`“${w.short}” — 이 뜻의 말은?`, opts, ans:opts.indexOf(w.w), explain:w.origin, word:w.w};
    }
    if (type === "old") {
      const s = w.steps[0];
      const others = pick(all.map(x => x.w), 3, [w.w]);
      const opts = shuffle([w.w, ...others]);
      return {id:`w:${w.w}:old`, type, q:`${s[0]}의 ‘${s[1]}’은(는) 지금의 어떤 말일까?`, opts, ans:opts.indexOf(w.w),
        explain:w.steps.map(x => `${x[0]} ${x[1]}`).join(" → "), word:w.w};
    }
    if (type === "root") {
      const mine = mask(firstSent(w.origin), w);
      const others = shuffle(all.filter(x => x !== w && x.origin)).slice(0, 3).map(x => mask(firstSent(x.origin), x));
      const opts = shuffle([mine, ...others]);
      return {id:`w:${w.w}:root`, type, q:`‘${w.w}’의 뿌리로 맞는 설명은?`, opts, ans:opts.indexOf(mine), explain:w.origin, word:w.w};
    }
    if (type === "hanja") {
      const ps = hanjaParts(w), p = ps[partIdx != null ? partIdx % ps.length : Math.floor(Math.random() * ps.length)];
      const pool = [...new Set(all.flatMap(x => hanjaParts(x).map(q => q[0])))].filter(c => c !== p[0]);
      const opts = shuffle([p[0], ...shuffle(pool).slice(0, 3)]);
      return {id:`w:${w.w}:hanja`, type, q:`‘${w.w}’의 뿌리 한자 가운데 ‘${p[1]} ${p[2]}’는?`, opts, ans:opts.indexOf(p[0]),
        explain:`${p[0]}: ${p[1]} ${p[2]} — ${p[3] || ""}`, word:w.w, big:true};
    }
  }
  function makeCfQ(id) {               // id = "cf:<항목>|<문항>"
    const [cid, qi] = id.slice(3).split("|"), c = CF().find(x => x.id === cid); if (!c) return null;
    const q = c.quiz[+qi]; if (!q) return null;
    const order = shuffle(q[1].map((t, k) => k));
    return {id, type:"cf", q:q[0], opts:order.map(k => q[1][k]), ans:order.indexOf(q[2]), explain:`${c.key} ${c.root}`, cf:cid};
  }
  function fromId(id) {
    if (id.startsWith("cf:")) return makeCfQ(id);
    const m = id.match(/^w:(.+):(\w+)$/); if (!m) return null;
    const w = W().find(x => x.w === m[1]); if (!w || !TYPES[m[2]] || !TYPES[m[2]].ok(w)) return null;
    return makeQ(m[2], w);
  }
  function round(mode) {
    if (mode === "due") return shuffle(dueIds()).slice(0, 20).map(fromId).filter(Boolean);
    if (mode === "cf") return shuffle(CF().flatMap(c => c.quiz.map((q, i) => `cf:${c.id}|${i}`))).slice(0, 10).map(makeCfQ).filter(Boolean);
    if (mode === "mix") {
      const types = Object.keys(TYPES).filter(t => t !== "trap");
      const out = [];
      for (let i = 0; i < 40 && out.length < 10; i++) {
        if (i % 4 === 3 && CF().length) { const c = CF()[Math.floor(Math.random() * CF().length)]; out.push(makeCfQ(`cf:${c.id}|${Math.floor(Math.random() * c.quiz.length)}`)); continue; }
        const t = types[Math.floor(Math.random() * types.length)], ws = W().filter(TYPES[t].ok);
        if (ws.length) out.push(makeQ(t, ws[Math.floor(Math.random() * ws.length)]));
      }
      return out.filter(Boolean);
    }
    const ws = shuffle(W().filter(TYPES[mode].ok)).slice(0, 10);
    return ws.map(w => makeQ(mode, w));
  }

  /* ── 진도 ── */
  function progressHTML() {
    const ws = W(), stories = ws.filter(w => typeof STORIES !== "undefined" && STORIES[w.w]).length;
    const toons = ws.filter(w => typeof WT !== "undefined" && WT.has(w.w)).length;
    const cols = {trap:"문해력 함정", change:"뜻·꼴의 변천", hidden:"숨은 한자", dialect:"사투리"};
    const colRows = Object.entries(cols).map(([k, l]) => { const list = ws.filter(w => w.col === k); const n = list.filter(w => S.seen["story:" + w.w]).length;
      return `<div class="st-bar"><span>${l}</span><i><b style="width:${list.length ? n / list.length * 100 : 0}%"></b></i><em>${n}/${list.length}</em></div>`; }).join("");
    const total = S.tally.ok + S.tally.no;
    return `<div class="st-grid">
      <div class="st-num"><b>${streak()}</b><span>일 연속 학습</span></div>
      <div class="st-num"><b>${seenCount("story")}</b><span>/ ${stories} 이야기 읽음</span></div>
      <div class="st-num"><b>${seenCount("toon")}</b><span>/ ${toons} 그림 이야기 봄</span></div>
      <div class="st-num"><b>${total ? Math.round(S.tally.ok / total * 100) : 0}%</b><span>정답률 (${total}문제)</span></div>
    </div>${colRows}`;
  }

  /* ── 화면 ── */
  function mount(el, opt = {}) {
    const st = {mode: opt.start || "home", r: null};
    const MODES = [["mix","섞어서 10문제"], ...Object.entries(TYPES).map(([k, v]) => [k, v.label]), ["cf","헷갈리는 말 문제"]];
    function start(mode) { st.mode = mode; st.r = {items: round(mode), n:0, score:0, picked:null}; render(); }
    function viewHome() {
      const due = dueIds().length;
      return `<div class="st-due ${due ? "" : "none"}">
          <div><b>오늘 복습할 문제 ${due}개</b><span>${due ? "틀렸던 문제와 단어장 단어가 1·3·7·14·30일 간격으로 돌아옵니다." : "오늘은 복습할 문제가 없어요. 새 문제를 풀어 보세요."}</span></div>
          ${due ? `<button class="cf-btn primary" data-st="due">복습 시작</button>` : ""}</div>
        <div class="st-modes">${MODES.map(([k, l]) => `<button data-st="${k}">${l}</button>`).join("")}</div>
        <h3 class="st-h">나의 학습 기록</h3>${progressHTML()}
        <p class="st-note">기록은 이 기기의 브라우저에만 저장됩니다.</p>`;
    }
    function viewQuiz() {
      const r = st.r;
      if (!r.items.length) return `<div class="cf-qbox"><p>${st.mode === "due" ? "오늘 복습할 문제가 없어요." : "문제를 만들 수 있는 단어가 아직 없어요."}</p><button class="cf-btn primary" data-st="home">처음으로</button></div>`;
      if (r.n >= r.items.length) return `<div class="cf-qbox cf-end"><div class="cf-score">${r.items.length}문제 중 ${r.score}개 정답</div>
        <p>틀린 문제는 내일 다시, 맞힌 문제는 점점 긴 간격으로 돌아옵니다.</p>
        <button class="cf-btn primary" data-st="${st.mode}">한 번 더</button> <button class="cf-btn" data-st="home">처음으로</button></div>`;
      const it = r.items[r.n], done = r.picked !== null;
      return `<div class="cf-qbox">
        <div class="cf-qnum">${esc((MODES.find(m => m[0] === st.mode) || ["", "오늘 복습"])[1])} · ${r.n + 1} / ${r.items.length}</div>
        <div class="cf-q">${esc(it.q).replace("( )", '<span class="cf-blank">(  )</span>')}</div>
        <div class="cf-opts ${it.type === "root" || it.type === "meaning" || it.type === "trap" ? "long" : ""}">${it.opts.map((o, k) => `<button class="cf-opt ${it.big ? "big" : ""} ${done ? (k === it.ans ? "ok" : k === r.picked ? "no" : "") : ""}" data-pick="${k}" ${done ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
        ${done ? `<div class="cf-fb"><b class="${r.picked === it.ans ? "cf-good" : "cf-bad"}">${r.picked === it.ans ? "정답!" : "아쉬워요."}</b> <span>${esc(it.explain || "")}</span></div>
        <div class="cf-qfoot">${it.word && opt.onWord ? `<button class="cf-btn" data-word="${esc(it.word)}">‘${esc(it.word)}’ 깊이 읽기</button>` : it.cf && opt.onCf ? `<button class="cf-btn" data-cf="${it.cf}">짝 카드 보기</button>` : "<span></span>"}
          <button class="cf-btn primary" data-next="1">${r.n + 1 < r.items.length ? "다음" : "결과 보기"}</button></div>` : ""}
      </div>`;
    }
    function render() {
      el.innerHTML = `<div class="st">
        <div class="cf-head"><h2>학습</h2><p>퀴즈로 확인하고, 간격 복습으로 오래 기억해요.</p></div>
        ${st.mode !== "home" ? `<button class="st-back" data-st="home">← 학습 처음으로</button>` : ""}
        ${st.mode === "home" ? viewHome() : viewQuiz()}</div>`;
      const on = (sel, fn) => el.querySelectorAll(sel).forEach(b => b.onclick = () => fn(b));
      on("[data-st]", b => b.dataset.st === "home" ? ((opt.onHome && opt.onHome()) || (st.mode = "home", render())) : start(b.dataset.st));
      on("[data-word]", b => opt.onWord(b.dataset.word));
      on("[data-cf]", b => opt.onCf(b.dataset.cf));
      on("[data-pick]", b => { const r = st.r; if (r.picked !== null) return; const it = r.items[r.n], k = +b.dataset.pick;
        r.picked = k; const ok = k === it.ans; if (ok) r.score++; record(it.id, ok); render(); });
      on("[data-next]", () => { st.r.n++; st.r.picked = null; render(); if (opt.scroll) el.scrollIntoView({block:"start"}); });
    }
    if (st.mode !== "home") start(st.mode); else render();
    return {render, start};
  }

  /* ── 이야기 대사 글로 보기 ── */
  function toonScript(name) {
    if (typeof WT === "undefined" || !WT.has(name) || typeof DOMParser === "undefined") return "";
    const doc = new DOMParser().parseFromString(`<div>${WT.render(name)}</div>`, "text/html");
    const panels = [...doc.querySelectorAll(".wt-panel")];
    const rows = panels.map((p, i) => {
      const lines = [...p.querySelectorAll("text")].map(t => { const ts = t.querySelectorAll("tspan"); return (ts.length ? [...ts].map(x => x.textContent).join(" ") : t.textContent).trim(); })
        .filter(s => s && !/^말뿌리 (웹툰|이야기)/.test(s) && s.length > 1);
      return lines.length ? `<li><b>${i + 1}컷</b> ${lines.map(esc).join(" / ")}</li>` : "";
    }).join("");
    return rows ? `<details class="st-script"><summary>이야기 대사 글로 보기</summary><ol>${rows}</ol></details>` : "";
  }

  return {record, enroll, seen, hasSeen: (kind, w) => !!S.seen[kind + ":" + w], dueCount: () => dueIds().length, streak, mount, toonScript, progressHTML};
})();
