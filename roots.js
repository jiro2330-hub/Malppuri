/* ═══════════════════════════════════════════════════════════
   말뿌리 — 뿌리로 엮어 보기
   · 한자로 엮기: 같은 한자가 들어간 말 모음
   · 어디서 온 말: 중국어·몽골어·범어·이두 등 출신별 모음
   · 시대 연표: 문헌에 처음 보이는 세기별 모음
   데이터는 WORDS(이야기가 있는 말)와 CONFUSE(헷갈리는 말)에서 자동으로 만든다.
   ═══════════════════════════════════════════════════════════ */
const ROOTS = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const isHan = c => /^[一-鿿]$/.test(c);

  function hanjaMap() {
    const m = new Map();
    const add = (c, hun, eum, word, kind) => {
      if (!isHan(c)) return;
      if (!m.has(c)) m.set(c, {c, hun, eum, words: new Map()});
      const e = m.get(c); if (!e.hun && hun) { e.hun = hun; e.eum = eum; }
      if (!e.words.has(word)) e.words.set(word, kind);
    };
    (typeof WORDS !== "undefined" ? WORDS : []).forEach(w => {
      (w.parts || []).forEach(p => add(p[0], p[1], p[2], w.w, "word"));
      [...(w.hj || "")].forEach(c => add(c, "", "", w.w, "word"));
    });
    const inWords = new Set((typeof WORDS !== "undefined" ? WORDS : []).flatMap(w => [w.w, ...w.w.split(" / ")]));
    (typeof CONFUSE !== "undefined" ? CONFUSE : []).forEach(c => c.pair.forEach(p => {
      const names = p.w.split(/\s*·\s*/), hjs = (p.hj || "").split(/\s*·\s*/);
      names.forEach((n, i) => {
        n = n.replace(/\(.*?\)/g, "").trim();
        if (/✕/.test(n) || inWords.has(n)) return;
        const h = names.length === hjs.length ? hjs[i] : names.length === 1 ? (p.hj || "") : "";
        [...h].forEach(ch => add(ch, "", "", n, "cf:" + c.id));
      });
    }));
    return [...m.values()].filter(e => e.words.size >= 2).sort((a, b) => b.words.size - a.words.size || a.c.localeCompare(b.c));
  }
  const ORIGIN = [
    ["중국어에서 빌린 말", w => /중국어/.test(w.type), "중국 사람들이 쓰던 말소리를 그대로 빌려 왔어요."],
    ["몽골어에서 빌린 말", w => /몽골어/.test(w.type), "고려 후기, 원나라 간섭기에 매·말과 함께 들어왔어요."],
    ["범어(산스크리트어)에서 온 말", w => /음역/.test(w.type), "불교와 함께 인도 말이 한자로 옮겨져 들어왔어요."],
    ["이두로 적던 말", w => /이두/.test(w.type), "한자의 뜻과 소리를 빌려 우리말을 적던 방식에서 왔어요."],
    ["한자어가 우리말처럼 변한 말", w => /변한 말|한자어 기원|취음|된소리화/.test(w.type), "소리가 바뀌어 한자어인 줄 모르고 쓰는 말이에요."],
    ["섞여서 만든 말", w => /\+|혼종/.test(w.type), "한자어와 고유어가 한 낱말 안에서 만났어요."],
    ["한자어", w => /^한자어$/.test(w.type), "한자 뜻을 알면 뜻이 보이는 말이에요."],
    ["순우리말", w => /^고유어/.test(w.type), "처음부터 우리말이었던 말이에요."],
  ];
  function originGroups() {
    const ws = typeof WORDS !== "undefined" ? WORDS : [], used = new Set();
    const g = ORIGIN.map(([l, f, d]) => { const list = ws.filter(w => !used.has(w.w) && f(w)); list.forEach(w => used.add(w.w)); return {l, d, list}; });
    const rest = ws.filter(w => !used.has(w.w)); if (rest.length) g.push({l:"그 밖의 말", d:"관용 표현, 은어, 어원 미상 등", list:rest});
    return g.filter(x => x.list.length);
  }
  function eraGroups() {
    const g = {};
    (typeof WORDS !== "undefined" ? WORDS : []).forEach(w => {
      const s = (w.steps || []).find(x => /\d+세기/.test(x[0])); if (!s) return;
      const c = +s[0].match(/(\d+)(?:\s*~\s*\d+)?\s*세기/)[1]; (g[c] = g[c] || []).push({w: w.w, form: s[1]});
    });
    return Object.keys(g).map(Number).sort((a, b) => a - b).map(c => ({c, list: g[c]}));
  }

  function mount(el, opt = {}) {
    const st = {tab: "hanja", sel: null};
    const chip = (w, kind) => kind && kind.startsWith("cf:")
      ? `<button class="rt-w cf" data-cf="${kind.slice(3)}">${esc(w)}</button>`
      : `<button class="rt-w" data-w="${esc(w)}">${esc(w)}</button>`;
    function vHanja() {
      const list = hanjaMap();
      return `<p class="rt-d">같은 한자가 들어간 말을 모았어요. 한자 하나를 알면 여러 말의 뜻이 함께 보여요. (${list.length}자)</p>
        <div class="rt-hgrid">${list.map(e => `<div class="rt-h"><div class="rt-c">${esc(e.c)}</div><div class="rt-hun">${esc(e.hun ? e.hun + " " + e.eum : "")}</div>
          <div class="rt-ws">${[...e.words].map(([w, k]) => chip(w, k)).join("")}</div></div>`).join("")}</div>`;
    }
    function vOrigin() {
      return originGroups().map(g => `<section class="rt-sec"><h3>${esc(g.l)} <small>${g.list.length}</small></h3><p class="rt-d">${esc(g.d)}</p>
        <div class="rt-ws">${g.list.map(w => chip(w.w)).join("")}</div></section>`).join("");
    }
    function vEra() {
      const gs = eraGroups();
      return `<p class="rt-d">문헌에 처음 보이는 시기로 늘어놓았어요. 옛 모습도 함께 보여요.</p>
        <div class="rt-era">${gs.map(g => `<div class="rt-row"><div class="rt-cent">${g.c}세기</div>
          <div class="rt-ws">${g.list.map(x => `<button class="rt-w" data-w="${esc(x.w)}">${esc(x.w)}<span class="rt-old">${esc(x.form)}</span></button>`).join("")}</div></div>`).join("")}</div>`;
    }
    function render() {
      const T = [["hanja","한자로 엮기"],["origin","어디서 온 말"],["era","시대 연표"]];
      el.innerHTML = `<div class="rt"><div class="cf-head"><h2>뿌리로 엮어 보기</h2><p>낱말들을 한자·출신·시대로 이어 봐요.</p></div>
        <div class="cf-modes">${T.map(([k, l]) => `<button class="${st.tab === k ? "on" : ""}" data-tab="${k}">${l}</button>`).join("")}</div>
        ${st.tab === "hanja" ? vHanja() : st.tab === "origin" ? vOrigin() : vEra()}</div>`;
      el.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { st.tab = b.dataset.tab; render(); });
      el.querySelectorAll("[data-w]").forEach(b => b.onclick = () => opt.onWord && opt.onWord(b.dataset.w));
      el.querySelectorAll("[data-cf]").forEach(b => b.onclick = () => opt.onCf && opt.onCf(b.dataset.cf));
    }
    render();
    return {render};
  }
  return {mount, hanjaMap, originGroups, eraGroups};
})();
