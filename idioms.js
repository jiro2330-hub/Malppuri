/* ═══════════════════════════════════════════════════════════
   말뿌리 — 속담·관용구
   자료: data/idioms.js (tools/build_idioms.py 가 우리말샘 수집분에서 만듦)
   한 줄 = [표제어, 종류(0 속담 · 1 관용구), [뜻…], 예문({ }가 표현 자리)]
   화면은 헷갈리는 말과 같은 cf-* 모양을 쓴다.
   ═══════════════════════════════════════════════════════════ */
const IDIOM = (() => {
  let DATA = null, waiting = [];
  window.IDIOM_LOAD = arr => { DATA = arr; markCommon(); waiting.forEach(f => f()); waiting = []; };
  function markCommon() {
    const nos = w => clean(w).replace(/ /g, ""), idx = new Map();
    DATA.forEach((r, i) => { const k = nos(r[0]); if (!idx.has(k)) idx.set(k, i); });
    COMMON_SET = new Set();
    COMMON.forEach(c => { const k = c.replace(/ /g, "");
      if (idx.has(k)) return COMMON_SET.add(idx.get(k));
      for (const [kk, i] of idx) if (kk.startsWith(k) || (k.startsWith(kk) && kk.length >= k.length - 2)) { COMMON_SET.add(i); break; } });
  }
  /* 표현 이름으로 찾기: 똑같은 것 → 괄호·띄어쓰기를 뺀 것 → 앞부분이 같은 것 */
  function findByName(name) {
    const nos = w => clean(w).replace(/ /g, ""), k = nos(name); let i = DATA.findIndex(r => r[0] === name);
    if (i < 0) i = DATA.findIndex(r => nos(r[0]) === k);
    if (i < 0) i = DATA.findIndex(r => { const x = nos(r[0]); return x.startsWith(k) || (k.startsWith(x) && x.length >= k.length - 2); });
    return i;
  }
  const isCommon = r => COMMON_SET && COMMON_SET.has(DATA.indexOf(r));
  const load = cb => { if (DATA) return cb(); waiting.push(cb);
    if (waiting.length === 1) { const s = document.createElement("script"); s.src = "data/idioms.js";
      s.onerror = () => { s.remove(); DATA = []; waiting.forEach(f => f()); waiting = []; DATA = null; }; document.head.appendChild(s); } };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const clean = w => w.replace(/\[[^\]]*\]/g, "").replace(/[()]/g, "").replace(/\s+/g, " ").trim();
  const KIND = ["속담", "관용구"];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sd = d => d.replace(/\s*<[^>]+>.*$/, "").trim();
  const exHTML = x => esc(x).replace(/\{([^}]*)\}/g, '<span class="id-hl">$1</span>');
  const PAGE = 40;
  /* 자주 쓰는 표현: 우리말샘에 빈도 정보가 없어 앱이 직접 고른 목록(교과서·일상에서 흔히 쓰는 것). 자료에 없는 것은 건너뜀 */
  const COMMON = ["가는 날이 장날", "가는 말이 고와야 오는 말이 곱다", "가랑비에 옷 젖는 줄 모른다", "가재는 게 편", "갈수록 태산", "개구리 올챙이 적 생각 못 한다", "개똥도 약에 쓰려면 없다", "고래 싸움에 새우 등 터진다", "고생 끝에 낙이 온다", "공든 탑이 무너지랴", "구슬이 서 말이라도 꿰어야 보배", "굴러온 돌이 박힌 돌 뺀다", "궁하면 통한다", "금강산도 식후경", "급할수록 돌아가라", "꿩 먹고 알 먹는다", "낫 놓고 기역 자도 모른다", "낮말은 새가 듣고 밤말은 쥐가 듣는다", "내 코가 석 자", "누워서 떡 먹기", "누워서 침 뱉기", "눈 가리고 아웅", "달면 삼키고 쓰면 뱉는다", "닭 쫓던 개 지붕 쳐다보듯", "도토리 키 재기", "돌다리도 두들겨 보고 건너라", "등잔 밑이 어둡다", "땅 짚고 헤엄치기", "떡 줄 사람은 생각도 않는데 김칫국부터 마신다", "뛰는 놈 위에 나는 놈 있다", "말 한마디에 천 냥 빚도 갚는다", "모르는 게 약", "목마른 사람이 우물 판다", "믿는 도끼에 발등 찍힌다", "밑 빠진 독에 물 붓기", "바늘 도둑이 소도둑 된다", "발 없는 말이 천 리 간다", "배보다 배꼽이 더 크다", "백지장도 맞들면 낫다", "번갯불에 콩 볶아 먹겠다", "벼 이삭은 익을수록 고개를 숙인다", "병 주고 약 준다", "비 온 뒤에 땅이 굳어진다", "빈 수레가 요란하다", "사공이 많으면 배가 산으로 간다", "서당 개 삼 년이면 풍월을 읊는다", "세 살 버릇 여든까지 간다", "소 잃고 외양간 고친다", "소문난 잔치에 먹을 것 없다", "쇠뿔도 단김에 빼라", "수박 겉 핥기", "식은 죽 먹기", "싼 것이 비지떡", "아니 땐 굴뚝에 연기 날까", "열 번 찍어 안 넘어가는 나무 없다", "우물 안 개구리", "우물을 파도 한 우물을 파라", "원숭이도 나무에서 떨어진다", "윗물이 맑아야 아랫물이 맑다", "자라 보고 놀란 가슴 솥뚜껑 보고 놀란다", "작은 고추가 더 맵다", "제 눈에 안경", "지렁이도 밟으면 꿈틀한다", "천 리 길도 한 걸음부터", "티끌 모아 태산", "하늘의 별 따기", "하늘이 무너져도 솟아날 구멍이 있다", "하룻강아지 범 무서운 줄 모른다", "호랑이도 제 말 하면 온다", "호랑이 굴에 가야 호랑이 새끼를 잡는다", "가는 날이 장날이다", "금강산 구경도 식후경", "꿀 먹은 벙어리", "옥에 티", "그림의 떡", "엎친 데 덮친 격", "울며 겨자 먹기", "쥐구멍에도 볕 들 날 있다", "남의 떡이 더 커 보인다", "시작이 반이다", "웃는 낯에 침 뱉으랴", "고양이 목에 방울 달기", "개천에서 용 난다", "같은 값이면 다홍치마", "될성부른 나무는 떡잎부터 알아본다", "말이 씨가 된다", "피는 물보다 진하다", "발이 넓다", "발을 끊다", "발 벗고 나서다", "눈이 높다", "눈에 밟히다", "눈코 뜰 새 없다", "손이 크다", "손을 떼다", "손을 씻다", "손에 땀을 쥐다", "입이 무겁다", "입이 짧다", "입에 침이 마르다", "귀가 얇다", "귀가 따갑다", "귀에 못이 박히다", "코가 납작해지다", "코 묻은 돈", "얼굴이 두껍다", "간이 크다", "간이 콩알만 해지다", "간에 기별도 안 가다", "배가 아프다", "비위가 좋다", "머리를 맞대다", "머리가 굵다", "어깨가 무겁다", "어깨를 나란히 하다", "가슴이 뜨끔하다", "가슴을 치다", "골탕을 먹다", "바가지를 쓰다", "바람을 맞다", "시치미를 떼다", "오지랖이 넓다", "김이 새다", "국수를 먹다", "미역국을 먹다", "파리를 날리다", "한술 더 뜨다", "허리띠를 졸라매다", "죽이 되든 밥이 되든", "산통을 깨다", "깨가 쏟아지다", "물 쓰듯 하다", "쥐 죽은 듯", "찬물을 끼얹다", "뜸을 들이다", "발등에 불이 떨어지다", "등을 돌리다", "귀를 기울이다", "코웃음을 치다", "혀를 내두르다", "입을 모으다", "눈을 감아 주다", "눈 깜짝할 사이", "손발이 맞다", "가방끈이 길다", "피가 마르다", "기가 막히다", "애가 타다", "속이 타다", "진땀을 빼다"];
  let COMMON_SET = null;


  /* 퀴즈 문제 만들기 */
  const quizPool = () => { const c = [...COMMON_SET].map(i => DATA[i]).filter(r => sd(r[2][0]).length <= 90); return c.length >= 30 ? c : DATA.filter(r => clean(r[0]).length <= 18 && sd(r[2][0]).length <= 70); };
  function qMeaning(r, pool) {
    const others = shuffle(pool.filter(o => o !== r)).slice(0, 3).map(o => sd(o[2][0]));
    const opts = shuffle([sd(r[2][0]), ...others]);
    return {kind:"뜻 고르기", q:`‘${clean(r[0])}’의 뜻은?`, opts, ans:opts.indexOf(sd(r[2][0])), r};
  }
  function qBlank(r, pool) {
    const toks = clean(r[0]).split(" ");
    const cand = toks.map((t, i) => [t, i]).filter(([t, i]) => /^[가-힣]{2,}$/.test(t) && (i < toks.length - 1 || toks.length <= 2));
    if (!cand.length) return null;
    const [tok, idx] = cand.sort((a, b) => b[0].length - a[0].length)[0];
    const bag = new Set(), last = tok.slice(-1); pool.concat(DATA.slice(0, 3000)).forEach(o => clean(o[0]).split(" ").forEach(t => { if (t !== tok && t.slice(-1) === last && Math.abs(t.length - tok.length) <= 1 && /^[가-힣]+$/.test(t)) bag.add(t); }));
    const wrong = shuffle([...bag]).slice(0, 3);
    if (wrong.length < 3) return null;
    const opts = shuffle([tok, ...wrong]);
    const shown = toks.map((t, i) => i === idx ? "( )" : t).join(" ");
    return {kind:"빈칸 채우기", q:shown, hint:sd(r[2][0]), opts, ans:opts.indexOf(tok), r};
  }

  function mount(el, opt = {}) {
    const st = { mode:"list", kind:-2, q:"", n:PAGE, sel:null, round:null };
    el.innerHTML = `<div class="cf"><div class="cf-head"><h2>속담·관용구</h2><p>불러오는 중…</p></div></div>`;
    load(() => { if (opt.pin) { const i = findByName(opt.pin); if (i >= 0) { st.pin = i; st.sel = i; } } render(); });

    function filtered() {
      const q = st.q.trim();
      return (st.kind === -2 ? [...COMMON_SET].sort((a, b) => (b === st.pin) - (a === st.pin) || a - b).map(i => DATA[i]) : DATA).filter(r => (st.kind < 0 || r[1] === st.kind) && (!q || r[0].includes(q) || clean(r[0]).includes(q) || r[2].some(d => d.includes(q))));
    }
    function cardHTML(r) {
      return `<article class="cf-card">
        <div class="cf-w" style="margin-bottom:10px">${esc(r[0])}</div>
        ${r[2].map((d, i) => `<div class="cf-m">${r[2].length > 1 ? `<b>${i + 1}.</b> ` : ""}${esc(d)}</div>`).join("")}
        ${r[3] ? `<div class="cf-root"><b>예문</b><p>${exHTML(r[3])}</p></div>` : ""}
        <div class="cf-src">출처: 우리말샘 ‘${esc(r[0])}’</div></article>`;
    }
    function listHTML() {
      const list = filtered();
      if (!list.length) return `<div class="cf-qbox"><p>찾는 표현이 없어요.</p></div>`;
      return `<div class="cf-count">${list.length.toLocaleString()}개${st.q ? "" : st.kind === -2 ? " · 앱이 고른 자주 쓰는 표현" : " · 짧은 것부터"}</div>` +
        list.slice(0, st.n).map(r => { const i = DATA.indexOf(r); return `<div class="cf-rowwrap ${st.sel === i ? "open" : ""}">
          <button class="cf-row" data-id-sel="${i}"><span class="cf-rt"><span class="cf-rw">${esc(r[0])}</span>
          <span class="cf-rk">${esc(sd(r[2][0]))}</span></span><span class="cf-rtag">${KIND[r[1]]}</span>
          <span class="cf-chev">${st.sel === i ? "−" : "+"}</span></button>${st.sel === i ? cardHTML(r) : ""}</div>`; }).join("") +
        (list.length > st.n ? `<button class="cf-btn" style="width:100%;margin-top:10px" data-id-more="1">더 보기 (${(list.length - st.n).toLocaleString()}개 남음)</button>` : "");
    }
    function todayHTML() {
      const pool = [...COMMON_SET].map(i => DATA[i]);
      const day = Math.floor(Date.now() / 864e5), r = pool[(day * 7919) % pool.length], r2 = pool[(day * 104729 + 13) % pool.length];
      return `<div class="cf-count">하루에 두 개씩 바뀌어요</div>${[r, r2].map(cardHTML).join("")}`;
    }
    function quizHTML() {
      const R = st.round;
      if (R.n >= R.items.length) return `<div class="cf-qbox cf-end"><div class="cf-score">${R.items.length}문제 중 ${R.score}개 정답</div>
        <button class="cf-btn primary" data-id-again="1">한 번 더</button></div>`;
      const it = R.items[R.n], done = R.picked !== null;
      return `<div class="cf-qbox"><div class="cf-qnum">${it.kind} · ${R.n + 1} / ${R.items.length}</div>
        <div class="cf-q">${esc(it.q).replace("( )", '<span class="cf-blank">(  )</span>')}</div>
        ${it.hint ? `<div class="cf-m" style="margin:-4px 0 12px">뜻: ${esc(it.hint)}</div>` : ""}
        <div class="cf-opts">${it.opts.map((o, k) => `<button class="cf-opt ${done ? (k === it.ans ? "ok" : k === R.picked ? "no" : "") : ""}" data-id-pick="${k}" ${done ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
        ${done ? `<div class="cf-fb"><b class="${R.picked === it.ans ? "cf-good" : "cf-bad"}">${R.picked === it.ans ? "정답!" : "아쉬워요."}</b> ${esc(it.r[0])} — ${esc(sd(it.r[2][0]))}
          ${it.r[3] ? `<br><span>${exHTML(it.r[3])}</span>` : ""}</div>
          <div class="cf-qfoot"><button class="cf-btn primary" data-id-next="1">${R.n + 1 < R.items.length ? "다음" : "결과 보기"}</button></div>` : ""}</div>`;
    }
    function newRound() {
      const pool = quizPool(), items = [];
      for (const r of shuffle(pool)) { if (items.length >= 10) break;
        const q = items.length % 2 ? qBlank(r, pool) : qMeaning(r, pool); if (q) items.push(q); }
      st.round = {items, n:0, score:0, picked:null};
    }
    function render() {
      if (!DATA.length) { el.innerHTML = `<div class="cf"><div class="cf-head"><h2>속담·관용구</h2><p data-off="1">자료를 불러오지 못했어요. 인터넷에 연결한 뒤 다시 열어 주세요. 한 번 열면 그다음부터는 연결 없이도 보여요.</p></div></div>`; return; }
      const nS = DATA.filter(r => r[1] === 0).length, nG = DATA.length - nS;
      const chips = `<div class="cf-chips">${[["자주 쓰는 것", -2, COMMON_SET.size], ["전체", -1, DATA.length], ["속담", 0, nS], ["관용구", 1, nG]].map(([l, k, c]) =>
        `<button class="cf-chip ${st.kind === k ? "on" : ""}" data-id-kind="${k}">${l} <small>${c.toLocaleString()}</small></button>`).join("")}</div>`;
      el.innerHTML = `<div class="cf">
        <div class="cf-head"><h2>속담·관용구</h2><p>우리말샘에서 모은 속담 ${nS.toLocaleString()}개 · 관용구 ${nG.toLocaleString()}개.</p></div>
        <div class="cf-modes">
          <button class="${st.mode === "list" ? "on" : ""}" data-id-mode="list">찾아보기</button>
          <button class="${st.mode === "today" ? "on" : ""}" data-id-mode="today">오늘의 표현</button>
          <button class="${st.mode === "quiz" ? "on" : ""}" data-id-mode="quiz">퀴즈 10문제</button>
        </div>
        ${st.mode === "list" ? `<input class="cf-search" type="search" placeholder="표현이나 뜻으로 찾기 (예: 발, 눈치)" value="${esc(st.q)}" data-id-q>${chips}<div class="cf-list" id="idlist">${listHTML()}</div>`
          : st.mode === "today" ? todayHTML() : quizHTML()}
        <p class="credit">출처: 국립국어원 우리말샘(CC BY-SA 2.0 KR). 우리말샘에는 쓰임 빈도 정보가 없어 ‘자주 쓰는 것’은 앱이 직접 고른 목록이고, ‘전체’는 짧은 표현부터 보여 줍니다.</p></div>`;
      wire();
    }
    function wire() {
      const on = (sel, fn) => el.querySelectorAll(sel).forEach(b => b.onclick = () => fn(b));
      on("[data-id-mode]", b => { st.mode = b.dataset.idMode; if (st.mode === "quiz") newRound(); render(); });
      on("[data-id-kind]", b => { st.kind = +b.dataset.idKind; st.n = PAGE; st.sel = null; render(); });
      on("[data-id-sel]", b => { const i = +b.dataset.idSel; st.sel = st.sel === i ? null : i; render(); });
      on("[data-id-more]", () => { st.n += PAGE; render(); });
      on("[data-id-pick]", b => { const R = st.round; if (R.picked !== null) return; R.picked = +b.dataset.idPick; if (R.picked === R.items[R.n].ans) R.score++; render(); });
      on("[data-id-next]", () => { st.round.n++; st.round.picked = null; render(); el.scrollIntoView({block:"start"}); });
      on("[data-id-again]", () => { newRound(); render(); });
      const qi = el.querySelector("[data-id-q]");
      if (qi) qi.oninput = () => { st.q = qi.value; st.n = PAGE; st.sel = null; el.querySelector("#idlist").innerHTML = listHTML(); wire(); };
    }
  }
  return { mount };
})();
