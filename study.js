/* ═══════════════════════════════════════════════════════════
   말뿌리 — 말놀이 엔진
   · 간격 복습(1·3·7·14·30일)  · 학습 기록(읽은 이야기·본 이야기·연속 학습일)
   · 놀이: 오늘의 뿌리 캐기(하루 10문제) / 진짜일까, 설일까 / 옛말 맞히기 / 한자 뿌리 찾기 / 함정 피하기
   · 가볍게 한 판: 단어→뜻 / 뜻→단어 / 뿌리 고르기 / 헷갈리는 말
   · 이야기 대사 글로 보기
   기록은 이 기기의 브라우저(localStorage)에만 저장된다.
   ═══════════════════════════════════════════════════════════ */
/* ── 진짜일까, 설일까: [말, 떠도는 유래, 답, 풀이]. 답 0 = 진짜, 1 = 지어낸 말, 2 = 아직 모름.
      앱의 단어 풀이(우리말샘 등으로 확인한 것)에 있는 내용만 쓴다. 번호가 기록에 쓰이므로 중간에 끼워 넣지 말고 끝에 더할 것 ── */
const FACTS = [
  ["사냥","‘산에 간다(山行)’는 한자말 ‘산행’이 변한 말이다.",0,"『용비어천가』에도 한자 ‘山行’으로 적혀 있어요."],
  ["총각","원래는 머리를 땋아 뿔 두 개처럼 묶는 것을 가리켰다.",0,"장가가기 전 남자가 그렇게 묶고 다녀서 사람을 가리키게 됐어요."],
  ["소나기","농부 둘이 비가 올지를 두고 ‘소 내기’를 한 데서 나왔다.",1,"옛말은 ‘쇠나기’예요. ‘쇠’는 ‘매우’, ‘나기’는 ‘나다’에서 왔어요."],
  ["행주치마","임진왜란 때 행주산성에서 치마로 돌을 나른 데서 나왔다.",1,"싸움은 1593년인데, 이 말은 1527년 책에 벌써 나와요."],
  ["어처구니","맷돌의 손잡이를 이르던 말이다.",2,"널리 퍼진 이야기지만 문헌 근거가 약해요. 정확한 뿌리는 아직 몰라요."],
  ["어리다","옛날에는 ‘어리석다’는 뜻이었다.",0,"훈민정음 서문의 ‘어린 백성’은 ‘어리석은 백성’이라는 뜻이에요."],
  ["도루묵","임금이 “도로 묵이라 불러라” 해서 붙은 이름이다.",1,"재미있는 이야기지만 우스개로 전해 온 것이라 믿을 수 없어요."],
  ["놈","옛날에는 욕이 아니라 그냥 ‘사람’이라는 뜻이었다.",0,"훈민정음 서문에도 ‘사람’의 뜻으로 나와요."],
  ["대박","큰 배(大舶)를 뜻하는 한자말에서 왔다.",2,"큰 배, 노름판의 ‘박’, 흥부의 박까지 여러 풀이가 있지만 정해진 답은 없어요."],
  ["장난","‘난리를 일으킨다’는 무거운 한자말에서 왔다.",0,"한자말 ‘작난(作亂)’이 부드럽게 바뀐 말이에요."],
  ["어쭈구리","물고기가 구 리를 달아났다는 고사 ‘어주구리’에서 왔다.",1,"그런 고사성어는 없어요. 꾸며 낸 이야기예요."],
  ["수박","물이 많은 박이라서 ‘물 수(水)’를 붙였다.",2,"그럴듯하지만 옛말의 소리 높낮이가 맞지 않아 단정하기 어려워요."],
  ["코끼리","‘코가 긴 것’이라는 뜻이다.",0,"옛말 ‘고키리’에서 왔어요. ‘고’가 바로 ‘코’의 옛말이에요."],
  ["황새","누런빛을 띠어서 ‘누를 황(黃)’을 붙였다.",1,"옛말은 ‘한새’, 곧 ‘큰 새’예요. ‘한’이 ‘황’으로 바뀌었어요."],
  ["술래","밤에 도둑과 불을 살피던 군졸 ‘순라’가 변한 말이다.",0,"숨은 아이를 찾는 모습이 순라군과 닮았지요."],
  ["빈대떡","빈대처럼 납작해서 붙은 이름이다.",2,"옛말 ‘빙쟈’와 이어지는지도 분명하지 않아요. 아직 몰라요."],
  ["입씨름","모래판에서 하는 씨름에 빗댄 말이다.",1,"옛말 ‘입힐훔’에서 왔어요. ‘힐후다’는 ‘다투다’라는 뜻이에요."],
  ["귀양","‘고향으로 돌아간다’는 한자말에서 왔다.",0,"한자말 ‘귀향(歸鄕)’의 ㅎ이 떨어진 말이에요."],
  ["감쪽같다","곶감 쪽을 남이 볼까 봐 얼른 먹어 치운 데서 나왔다.",1,"끼워 맞춘 풀이예요. 감나무 접붙이기 ‘감접’에서 왔다고 보는 쪽이 유력해요."],
  ["감투","만주말에서 들어온 말이다.",2,"만주말이라는 주장과 중국말이라는 주장이 맞서고 있어요."],
  ["해장국","‘술기운을 푼다’는 ‘해정’에 ‘국’이 붙어 변한 말이다.",0,"‘해정(解酲)국’이 ‘해장국’이 됐어요. 창자(장)와는 상관없어요."],
  ["업둥이","누가 업어다 놓고 간 아이라는 뜻이다.",1,"‘업’은 집안에 복을 가져다준다고 믿던 존재예요. 복덩이라는 뜻이지요."],
  ["동치미","‘겨울에 담근다’는 뜻의 한자말에서 왔다.",0,"‘동침(冬沈)’에 ‘-이’가 붙은 말이에요."],
  ["난장판","과거 시험장의 어지러운 모습에서 나왔다.",2,"그 풀이가 유명하지만, 크게 벌이던 장 ‘난장’에서 왔다는 설명도 있어요."],
  ["시치미","매의 주인을 밝힌 이름표였다.",0,"남의 매를 잡아 이름표를 떼고 제 것인 척한 데서 ‘시치미를 떼다’가 나왔어요."],
  ["하룻강아지","태어난 지 하루 된 강아지라는 뜻이다.",1,"한 살 된 짐승을 ‘하릅’이라 했어요. 한 살 된 ‘하릅강아지’가 변한 말로 봐요."],
  ["유레카","아르키메데스가 목욕탕에서 정말로 외친 말이다.",2,"한참 뒤에 다른 사람이 적은 이야기라 실제로 있었는지는 확실하지 않아요."],
  ["메아리","‘산에 사는 것’이라는 뜻이다.",0,"옛말 ‘뫼ᅀᅡ리’에서 왔어요. ‘뫼’가 바로 산이에요."],
  ["흥정","‘흥’이 나서 ‘정’을 나눈다는 뜻이다.",1,"근거 없는 말풀이예요. 옛 중국말을 빌려 온 것으로 봐요."],
  ["사랑","‘헤아린다’는 한자말 ‘사량(思量)’에서 왔다.",2,"처음부터 우리말이었다는 견해와 맞서고 있어요."],
  ["개차반","‘개가 먹는 음식’이라는 뜻이다.",0,"‘차반’은 음식을 이르던 옛말이에요. 개가 먹는 음식은… 똥이지요."],
  ["자린고비","생선을 소금에 ‘절인’ 데서 나온 말이다.",1,"‘절다’와는 관계가 없어요. ‘기름이 밴’이라는 뜻의 ‘결은’에서 왔다고 봐요."],
  ["깍쟁이","서울 청계천 가에 살던 이들을 부르던 말이 변했다.",2,"그렇게 전하지만 뒷받침하는 옛 기록을 찾지 못했어요."],
  ["퇴짜","나라에 바친 옷감이 나쁘면 ‘퇴(退)’ 자를 찍던 데서 왔다.",0,"물건을 물리친다는 도장이 ‘퇴짜 놓다’가 됐어요."],
  ["기와","기와를 뜻하는 한자 ‘와(瓦)’에서 온 한자말이다.",1,"뿌리는 순우리말 ‘디새’예요. ‘질그릇 흙’과 ‘지붕 이엉’이 합친 말로 봐요."],
  ["징크스","개미잡이라는 새의 이름에서 왔다.",2,"연극에 나온 불운한 인물의 이름에서 왔다는 연구도 있어요."],
  ["쟁기","옛날에는 무기를 뜻하기도 했다.",0,"옛말 ‘잠개’는 무기나 연장을 두루 이르다가 농기구로 뜻이 좁아졌어요."],
  ["쇠스랑","처음부터 쇠로 만들어서 ‘쇠’가 붙었다.",1,"옛말은 ‘쇼시랑’이고, 나무로 만든 ‘나모 쇼시랑’도 있었어요."],
  ["탕평채","영조 임금의 탕평책 자리에 오른 음식이라 붙은 이름이다.",2,"널리 알려진 이야기지만, 영조 때 기록에서는 확인되지 않는다는 지적이 있어요."],
  ["카디건","어느 영국 백작의 이름에서 왔다.",0,"크림 전쟁 때 이 옷을 즐겨 입은 카디건 백작이에요."],
  ["백조의 노래","백조는 정말로 죽기 직전에만 노래한다.",1,"유럽의 옛 전설이에요. 실제로는 그때에만 노래하는 것이 아니에요."],
  ["고수레","굶주려 죽은 고씨를 위로하던 데서 나왔다.",2,"고씨 이야기 말고도 여러 이야기가 전하고, 언제 시작됐는지는 알 수 없어요."],
  ["헝겊","‘헌 것’이라는 말이 변했다.",0,"옛말 ‘헌것’이 ‘헝것’을 거쳐 ‘헝겊’이 됐어요."],
  ["병아리","옛말 ‘비육’이 변한 말이다.",2,"‘비육’이 병아리를 뜻한 것은 맞지만, 두 말이 이어지는지는 알 수 없어요."],
  ["산타클로스","실제로 있던 성인의 이름에서 왔다.",0,"4세기 무렵의 주교였던 성 니콜라스예요."],
  ["이판사판","조선 때 스님은 어느 쪽이 되든 막다른 길이라 나온 말이다.",2,"유명한 풀이지만, 쉽게 믿기 어렵다고 본 어원학자도 있어요."]
];
/* ── 함정 피하기: [말, 물음, 맞는 답, [흔한 오해, …], 풀이] ── */
/* 처음 온 날의 ‘오늘의 뿌리 캐기’: 누구나 아는 말로만. ‘아직 몰라요’가 답인 것은 넣지 않는다 */
const FIRST_Q = ["w:금일:trap", "f:24", "w:결재 / 결제:trap", "f:12", "w:하룻강아지:trap", "f:10", "w:우천 시:trap", "f:3", "w:까치설:trap", "f:13"];
const TRAPS = [
  ["심심하다","“심심한 사과를 드립니다.” 어떤 사과일까?","매우 깊고 간절한 사과",["지루하고 성의 없는 사과","싱거워서 맛없는 사과"],"‘심할 심(甚)’에 ‘깊을 심(深)’이에요. 지루하다는 ‘심심하다’와는 다른 말이에요."],
  ["금일","화요일에 받은 문자. “금일까지 제출하세요.” 언제까지일까?","화요일",["금요일","수요일"],"금일(今日)은 ‘오늘’이에요. 금요일의 ‘금’은 쇠 금(金)이에요."],
  ["사흘","“사흘 동안 쉽니다.” 며칠을 쉴까?","3일",["4일","10일"],"사흘은 3일, 나흘이 4일이에요."],
  ["무운","“무운을 빕니다.” 무슨 뜻일까?","좋은 결과가 있기를 바란다",["운이 없기를 바란다","운에 기대지 마라"],"없을 무(無)가 아니라 싸움을 뜻하는 무(武)예요."],
  ["우천 시","“우천 시 체육관에서 합니다.” 언제 체육관으로 갈까?","비가 올 때",["우천이라는 도시에 갈 때","비가 그친 다음 날"],"우천(雨天)은 비 오는 날씨, ‘시’는 때예요."],
  ["결재 / 결제","팀장님께 휴가 신청서를 올리고 받는 것은?","결재",["결제"],"윗사람의 승인은 결재, 돈을 치르는 것은 결제예요."],
  ["일절 / 일체","“외부 음식 반입 ( ) 금지”에 맞는 말은?","일절",["일체"],"금지나 부정에는 ‘전혀’라는 뜻의 일절을 써요. 일체는 ‘모두’예요."],
  ["시발점","“작은 실수가 사건의 시발점이었다.” 시발점은?","일이 처음 시작되는 계기",["일이 모두 끝나는 곳","욕이 오가는 다툼"],"‘비로소 시, 필 발, 점 점’이에요. 욕과는 아무 상관이 없어요."],
  ["영부인","영부인은 누구를 이르는 말일까?","남의 아내를 높여 이르는 말",["대통령의 아내만 이르는 말","자기 아내를 낮춰 이르는 말"],"대통령의 아내에게만 쓰는 말로 알기 쉽지만, 남의 아내를 두루 높이는 말이에요."],
  ["까치설","까치설은 언제일까?","설날의 바로 전날",["설날의 다음 날","까치가 처음 우는 날"],"‘작은설’이라는 뜻으로 봐요. 까치라는 새와는 관계가 적어요."],
  ["삼수갑산","“삼수갑산에 가는 한이 있어도”의 삼수갑산은?","몹시 험하고 어려운 곳",["경치가 빼어난 산과 물","물이 세 갈래로 흐르는 곳"],"함경도의 험하고 추운 두 고장 이름이에요. ‘산수갑산’이 아니에요."],
  ["샛강","샛강은 어떤 강일까?","큰 강에서 갈라졌다가 다시 합쳐지는 강",["큰 강으로 흘러드는 작은 강","바다로 곧장 빠지는 짧은 강"],"중간에 섬을 만들고 다시 만나요. 여의도를 끼고 도는 물줄기가 그래요."],
  ["가리키다","“손가락으로 산을 ( ).”에 맞는 말은?","가리키다",["가르치다"],"방향은 가리키고, 지식은 가르쳐요. 옛날에는 두 말이 하나였어요."],
  ["저녁 굶은 초라","“저녁 굶은 초라”는 무엇을 빗댄 말일까?","흘려 써서 알아보기 힘든 글씨",["힘없이 꺼져 가는 양초","시어 버린 식초"],"여기서 ‘초’는 흘려 쓰는 글씨체인 초서예요."],
  ["강원도 삼척","“방이 강원도 삼척이다.” 어떤 방일까?","몹시 추운 방",["아주 먼 곳에 있는 방","바다가 잘 보이는 방"],"불을 때지 않아 아주 추운 방을 빗댄 말이에요."],
  ["도루묵","“말짱 도루묵이 됐다.” 무슨 뜻일까?","애쓴 일이 아무 보람 없이 됐다",["생각보다 일이 잘 풀렸다","값싸고 맛있는 것을 얻었다"],"애써 한 일이 헛일이 되었을 때 써요."],
  ["흥정","흥정한다는 것은?","사고팔려고 값이나 조건을 의논하는 것",["흥이 나서 정을 나누는 것","물건을 덤으로 얹어 주는 것"],"‘흥과 정’으로 푸는 이야기는 근거가 없어요."],
  ["업둥이","업둥이는 어떤 아이일까?","집 앞에 버려졌거나 우연히 얻어 기른 아이",["늘 등에 업고 다니는 아이","집안에서 막내로 태어난 아이"],"‘업다’가 아니라, 복을 가져다준다는 ‘업’에서 온 말이에요."],
  ["타산지석","타산지석으로 삼는 것은?","남의 잘못이나 하찮은 것에서도 배우는 것",["훌륭한 사람을 그대로 본받는 것","남의 물건을 탐내는 것"],"다른 산의 ‘나쁜 돌’이에요. 훌륭한 본보기에는 어울리지 않아요."],
  ["하룻강아지","하룻강아지는 원래 어떤 강아지일까?","한 살 된 강아지",["태어난 지 하루 된 강아지","하루 종일 자는 강아지"],"짐승의 한 살을 ‘하릅’이라 했어요. ‘하릅강아지’가 변한 말로 봐요."]
];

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
  S.box = S.box || {}; S.due = S.due || {}; S.seen = S.seen || {}; S.days = S.days || []; S.tally = S.tally || {ok:0, no:0}; S.last = S.last || {}; S.wrong = S.wrong || {}; S.log = S.log || {}; S.deep = S.deep || 0; S.keep = S.keep || []; S.tale = S.tale || {};
  if (!S.cfIn) {                       // 예전 ‘헷갈리는 말’ 퀴즈의 틀린 기록을 한 번 옮겨 온다
    try { const o = JSON.parse(localStorage.getItem("malppuri-cf-wrong") || "{}"); Object.keys(o).forEach(k => { S.wrong["cf:" + k] = Math.max(S.wrong["cf:" + k] || 0, o[k] || 1); }); } catch(e) {}
    S.cfIn = 1;
  }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const markDay = () => { const t = today(); if (!S.days.includes(t)) { S.days.push(t); S.days = S.days.slice(-400); } };

  /* ── 기록 ── */
  function mark(id, ok) {
    const b = ok ? Math.min((S.box[id] || 0) + (S.last[id] === today() ? 0 : 1), 5) || 1 : 1;   // 같은 날 거듭 맞혀도 한 단계만 오른다
    S.last[id] = today(); S.box[id] = b; S.due[id] = addDays(ok ? INT[b] : 1);
    if (!ok) S.wrong[id] = (S.wrong[id] || 0) + 1;
  }
  function record(id, ok) {
    mark(id, ok);
    const g = S.log[today()] = S.log[today()] || [0, 0]; g[0]++; if (ok) g[1]++;
    const ks = Object.keys(S.log).sort(); while (ks.length > 120) delete S.log[ks.shift()];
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
  const plain = t => String(t || "").replace(/<[^>]+>/g, "");
  const hanjaAsk = w => w.type === "차용어" || w.w === "마지기" ? [] : hanjaParts(w).filter(p => String(p[2]).length === 1 && w.w.includes(p[2]) && w.w.split(p[2]).length === 2);   // 말 안에 그 소리가 한 번만 있는 한자
  const FACT_OPTS = ["진짜예요", "지어낸 말이에요", "아직 몰라요"];
  const near = (w, all) => { const c = all.filter(x => x !== w && (x.w.length >= 4) === (w.w.length >= 4)); return c.length > 20 ? c : all; };   // 길이가 비슷한 말끼리 보기로
  const TYPES = {
    meaning: {label:"단어 → 뜻", ok: w => !!w.short},
    word:    {label:"뜻 → 단어", ok: w => !!w.short},
    old:     {label:"옛말 맞히기", ok: hasOld},
    root:    {label:"뿌리 고르기", ok: w => !!w.origin},
    hanja:   {label:"한자 뿌리 찾기", ok: w => hanjaAsk(w).length > 0},
    trap:    {label:"함정 피하기", ok: w => TRAPS.some(t => t[0] === w.w)}
  };
  function makeQ(type, w, partIdx) {
    const all = W();
    if (type === "trap" && TYPES.trap.ok(w)) {
      const t = TRAPS.find(x => x[0] === w.w), opts = shuffle([t[2], ...t[3]]);
      return {id:`w:${w.w}:trap`, type, q:t[1], opts, ans:opts.indexOf(t[2]), explain:t[4], word:w.w};
    }
    if (type === "meaning" || type === "trap") {
      const others = pick(near(w, all).map(x => x.short), 3, [w.short]);
      const opts = shuffle([w.short, ...others]);
      return {id:`w:${w.w}:${type}`, type, q:`‘${w.w}’의 뜻은?`, opts, ans:opts.indexOf(w.short), explain:w.origin, word:w.w};
    }
    if (type === "word") {
      const others = pick(near(w, all).map(x => x.w), 3, [w.w]);
      const opts = shuffle([w.w, ...others]);
      return {id:`w:${w.w}:word`, type, q:`“${w.short}” 무슨 말일까?`, opts, ans:opts.indexOf(w.w), explain:w.origin, word:w.w};
    }
    if (type === "old") {
      const s = w.steps[0];
      const olds = shuffle(all.filter(x => x !== w && hasOld(x)).map(x => x.w)), L = w.w.length, others = [...olds.filter(x => x.length === L), ...olds.filter(x => x.length !== L && Math.abs(x.length - L) < 2), ...olds.filter(x => Math.abs(x.length - L) > 1)].slice(0, 3);
      const opts = shuffle([w.w, ...others]);
      return {id:`w:${w.w}:old`, type, q:`옛말 ‘${s[1]}’, 지금은 어떤 말이 되었을까?`, opts, ans:opts.indexOf(w.w),
        explain:w.steps.map(x => `${x[0]} ${x[1]}`).join(" → "), word:w.w};
    }
    if (type === "root") {
      const mine = mask(firstSent(w.origin), w);
      const others = shuffle(all.filter(x => x !== w && x.origin)).slice(0, 3).map(x => mask(firstSent(x.origin), x));
      const opts = shuffle([mine, ...others]);
      return {id:`w:${w.w}:root`, type, q:`‘${w.w}’의 뿌리로 맞는 설명은?`, opts, ans:opts.indexOf(mine), explain:w.origin, word:w.w};
    }
    if (type === "hanja") {
      const ps = hanjaAsk(w), p = ps[Math.floor(Math.random() * ps.length)], show = x => `${x[0]}  ${x[1]}`;
      const seen = new Set([p[0]]), mean = new Set([p[1]]), pool = shuffle(all.flatMap(hanjaParts)).filter(x => !(seen.has(x[0]) || mean.has(x[1])) && (seen.add(x[0]), mean.add(x[1]), true));
      const same = pool.filter(x => x[2] === p[2]).slice(0, 3), opts = shuffle([show(p), ...[...same, ...pool.filter(x => x[2] !== p[2])].slice(0, 3).map(show)]);
      return {id:`w:${w.w}:hanja`, type, q:`‘${w.w}’의 ‘${p[2]}’에는 어떤 뜻이 숨어 있을까?`, opts, ans:opts.indexOf(show(p)),
        explain:`${p[1]} ${p[2]}(${p[0]}). ${w.short}`, word:w.w};
    }
  }
  function makeFact(i) { const f = FACTS[i]; return f && {id:`f:${i}`, type:"fact", q:f[1], opts:FACT_OPTS, ans:f[2], explain:f[3], word:f[0]}; }
  function makeCfQ(id) {               // id = "cf:<항목>|<문항>"
    const [cid, qi] = id.slice(3).split("|"), c = CF().find(x => x.id === cid); if (!c) return null;
    const q = c.quiz[+qi]; if (!q) return null;
    const order = shuffle(q[1].map((t, k) => k));
    return {id, type:"cf", q:q[0], opts:order.map(k => q[1][k]), ans:order.indexOf(q[2]), explain:`${c.key} ${c.root}`, cf:cid};
  }
  /* ── 맞춤법 문제(spell.js, 말뿌리에서 직접 쓴 것): 맞춤법을 열 때만 받는다 ── */
  const SP = () => typeof window !== "undefined" && window.SPELL || [];
  let spWait = null;
  const loadQuiz = () => SP().length ? Promise.resolve(true) : spWait || (spWait = new Promise(res => { const t = document.createElement("script"); t.src = "spell.js"; t.onload = () => res(true); t.onerror = () => { spWait = null; t.remove(); res(false); }; document.head.appendChild(t); }));
  const loadSpell = () => Promise.all([loadQuiz(), loadTale()]).then(x => x[0]);
  const isTl = id => id.startsWith("tl:"), isSp = id => id.startsWith("sp:") || isTl(id), isCf = id => id.startsWith("cf:");
  let spIx = null; const spRow = id => { if (isTl(id)) return tlRow(id); if (!SP().length) return null; if (!spIx) spIx = new Map(SP().map(q => [q[0], q])); return spIx.get(id.slice(3)); };
  /* ── 옛이야기 속 틀린 말 찾기(tale.js, 글은 말뿌리에서 직접 쓴 것) ── */
  const TL = () => typeof window !== "undefined" && window.TALES || [];
  let tlWait = null;
  const loadTale = () => TL().length ? Promise.resolve(true) : tlWait || (tlWait = new Promise(res => { const t = document.createElement("script"); t.src = "tale.js"; t.onload = () => res(true); t.onerror = () => { tlWait = null; t.remove(); res(false); }; document.head.appendChild(t); }));
  const SLOT = /\[([^\[\]|]+)\|([^\[\]|]+)\|((?:[^\[\]]|\[[^\]]*\])*)\]/g;
  /* 옛이야기에서 놓친 말을 빈칸 문제로. id = "tl:<편>|<몇 번째 말>" */
  function tlRow(id) {
    const [i, k] = id.slice(3).split("|").map(Number), t = TL()[i]; if (!t) return null; let n = 0, hit = null, q = "";
    for (const line of t.s) { q = line.replace(SLOT, (m, a, b, c) => { if (n++ !== k) return a; hit = [a, b, c]; return "( )"; }); if (hit) break; }
    return hit && [id, id, "", "tale", 1, q, [hit[0], hit[1]], 0, hit[2], "", ""];
  }
  /* 글을 누를 수 있는 낱말로 나누고, 네 곳만 틀린 꼴로 바꾼다. 지난번에 안 나온 곳을 먼저 쓴다 */
  function makeTale(i, avoid = []) {
    const t = TL()[i]; if (!t) return null; let n = 0;
    const rows = t.s.map(line => { const slots = []; const s = line.replace(SLOT, (m, a, b, c) => { slots.push({a, b, c, k:n++}); return `\u0001${slots.length - 1}\u0002`; });
      return s.split(" ").map(w => { const m = w.match(/^(.*?)\u0001(\d+)\u0002(.*)$/); return m ? {pre:m[1], post:m[3], ...slots[+m[2]]} : {t:w}; }); });
    const ks = shuffle([...Array(n).keys()]).sort((x, y) => avoid.includes(x) - avoid.includes(y)).slice(0, 4);
    rows.forEach(r => r.forEach(w => { w.bad = w.a !== undefined && ks.includes(w.k); }));
    return {i, w:t.w, g:t.g || "", rows, ks, found:[], life:3, msg:null, hint:-1, tried:[], over:false};
  }
  const CATS = {short:["준","줄어든 말","돼, 봬요, 왠지의 비밀"], root:["뿌","뿌리가 보이는 말","며칠, 햅쌀, 수탉"], hanja:["漢","한자에서 온 말","희한하다, 일사불란"],
    sai:["ㅅ","사이에 낀 시옷","나뭇잎, 전셋집, 해님"], space:["띄","홀로 서는 말","띄울까, 붙일까"], pair:["짝","갈라진 짝말","맞히다와 맞추다"], loan:["외","물 건너온 말","로봇, 깁스, 앙코르"]};
  const ofCat = k => q => q[3] === k;
  let whyIx = null;                   // ‘왜 이렇게 쓸까?’: 바른말과 똑같은 이야기나 짝 카드가 있을 때만
  const why = a => { if (!whyIx) { whyIx = new Map(); W().forEach(w => w.w.split(/\s*\/\s*/).forEach(x => whyIx.set(x, w.w))); } return whyIx.get(a) || ""; };
  function makeSp(id) {
    const r = spRow(id); if (!r) return null;
    const o = shuffle(r[6].map((t, k) => k)), a = r[6][r[7]], w = why(a);
    return {id, type:"sp", kind:r[3] === "tale" ? "이야기 속 틀린 말" : CATS[r[3]][1], q:r[5], opts:o.map(k => r[6][k]), ans:o.indexOf(r[7]), explain:r[8], tip:r[9], ex:r[10], word:w, right:a};
  }
  function fromId(id) {
    if (id.startsWith("cf:")) return makeCfQ(id);
    if (isSp(id)) return makeSp(id);
    if (id.startsWith("f:")) return makeFact(+id.slice(2)) || null;
    const m = id.match(/^w:(.+):(\w+)$/); if (!m) return null;
    const w = W().find(x => x.w === m[1]); if (!w || !TYPES[m[2]]) return null;
    const t = TYPES[m[2]].ok(w) ? m[2] : "meaning", q = makeQ(t, w); q.id = id; return q;
  }
  function round(mode) {
    if (mode === "due") return shuffle(dueIds()).slice(0, 20).map(fromId).filter(Boolean);
    if (mode === "cf") return shuffle(CF().flatMap(c => c.quiz.map((q, i) => `cf:${c.id}|${i}`))).slice(0, 10).map(makeCfQ).filter(Boolean);
    if (mode === "weak") return shuffle(weak().slice(0, 20)).slice(0, 10).map(x => fromId(x.id));
    if (mode === "mine") {             // 단어장에 넣은 말로
      const ts = ["meaning","old","hanja","trap","root","word"], ws = (mineIds || []).map(n => W().find(w => w.w === n)).filter(Boolean).map(w => { const t = shuffle(ts.filter(t => TYPES[t].ok(w)))[0]; return t && `w:${w.w}:${t}`; }).filter(Boolean);
      return shuffle([...ws, ...S.keep]).slice(0, 10).map(fromId);
    }
    if (mode.startsWith("s_")) {
      const used = new Set(), out = [], put = q => { if (!q || used.has(q[1]) || out.length >= 10) return false; used.add(q[1]); out.push(isTl(String(q[0])) ? q[0] : "sp:" + q[0]); return true; };
      const pool = f => fresh(SP().filter(f).map(q => "sp:" + q[0])).map(spRow);
      if (mode === "s_daily") {
        const cf = []; shuffle(dueIds().filter(x => isSp(x) || isCf(x))).slice(0, 4).forEach(x => isCf(x) ? cf.push(x) : put(spRow(x)));
        const pools = {}; for (const c of ["short","root","hanja","sai","space","pair","loan","root","short","pair","hanja","sai"]) { const p = pools[c] = pools[c] || pool(ofCat(c)); if (out.length + cf.length >= 10) break; while (p.length && !put(p.shift())); }
        return shuffle([...out, ...cf]).map(fromId);
      }
      const p = pool(ofCat(mode.slice(2))); p.forEach(put);
      for (const q of p) if (out.length < 10 && !out.includes("sp:" + q[0])) out.push("sp:" + q[0]);   // 규칙 묶음이 적은 갈래는 다른 예문으로 채운다
      return shuffle(out).map(fromId);
    }
    if (mode === "deep") {            // 끝없이: 유형을 번갈아, 같은 말은 한 번만
      const used = new Set(), out = [], T = ["old","fact","hanja","word","trap","old","hanja","fact","word"];
      const pools = Object.fromEntries([...new Set(T)].map(t => [t, t === "fact" ? shuffle(FACTS.map((f, i) => `f:${i}`)) : shuffle(W().filter(TYPES[t].ok).map(w => `w:${w.w}:${t}`))]));
      for (let i = 0; out.length < 200 && i < 1200; i++) { const id = pools[T[i % T.length]].pop(), k = id && wordOf(id); if (id && !used.has(k)) { used.add(k); out.push(id); } }
      return out;                     // 번호만 만들고 문제는 나올 때 만든다
    }
    if (mode === "fact") return fresh(FACTS.map((f, i) => `f:${i}`)).slice(0, 10).map(fromId);
    if (mode === "daily" && window.MP_FIRST && !S.daily) { const q = FIRST_Q.map(fromId).filter(Boolean); if (q.length === 10) return q; }   // 첫날 첫 판은 쉬운 문제로, 차례도 그대로
    if (mode === "daily") {
      const used = new Set(), out = [], put = q => { if (!q) return false; const k = q.word || q.id; if (used.has(k)) return false; used.add(k); out.push(q); return true; };
      shuffle(dueIds().filter(x => !isSp(x) && !isCf(x))).map(fromId).forEach(q => { if (out.length < 4) put(q); });
      for (const t of ["fact","old","hanja","trap","root","fact","old","hanja","meaning","trap","fact","old","hanja"]) {
        if (out.length >= 10) break;
        for (const id of fresh(t === "fact" ? FACTS.map((f, i) => `f:${i}`) : W().filter(TYPES[t].ok).map(w => `w:${w.w}:${t}`))) if (put(fromId(id))) break;
      }
      return shuffle(out);
    }
    return fresh(W().filter(TYPES[mode].ok).map(w => `w:${w.w}:${mode}`)).slice(0, 10).map(fromId);
  }
  /* 안 풀어 본 것 먼저, 그다음은 오래된 것부터 */
  const fresh = ids => shuffle(ids).sort((a, b) => (S.last[a] || S.due[a] ? 1 : 0) - (S.last[b] || S.due[b] ? 1 : 0) || String(S.last[a] || "").localeCompare(String(S.last[b] || "")));

  /* ── 오늘의 뿌리 캐기: 하루에 한 묶음, 나갔다 와도 이어서 ── */
  const DAYS = {daily:"daily", s_daily:"sday"};
  function daily(m = "daily") { const d = S[DAYS[m]]; return d && d.d === today() && d.ids.length && d.n ? {n:d.n, total:d.ids.length, ok:d.ok, done:d.n >= d.ids.length} : null; }
  function openDaily(m = "daily") {
    const K = DAYS[m]; let d = S[K];
    if (!d || d.d !== today() || !d.ids.length) { const items = round(m).filter(Boolean); d = S[K] = {d:today(), ids:items.map(x => x.id), n:0, ok:0, miss:[], marks:[]}; save(); return {items, n:0, score:0, picked:null, miss:[], marks:[], daily:K}; }
    const items = d.ids.map(fromId).map(q => q || makeFact(0));
    return {items, n:d.n, score:d.ok, picked:null, miss:d.miss.slice(), marks:(d.marks || []).slice(), daily:K};
  }
  /* ── 뿌리내린 말: 날을 두고 세 번 맞힌 말 ── */
  const GROW = [[0,"씨앗"],[3,"새싹"],[15,"어린나무"],[50,"큰 나무"],[120,"아름드리나무"]];
  const wordOf = id => isSp(id) ? "" : id.startsWith("f:") ? (FACTS[+id.slice(2)] || [])[0] : id.startsWith("cf:") ? id.split("|")[0] : id.split(":")[1];
  const rooted = () => new Set(Object.keys(S.box).filter(id => S.box[id] >= 3).map(wordOf).filter(Boolean)).size;
  /* 자주 틀리는 말: 아직 뿌리내리지 못한 것만, 많이 틀린 순 */
  function weak() { return Object.keys(S.wrong).filter(id => (S.box[id] || 0) < 3).map(id => ({id, w:wordOf(id), n:S.wrong[id]})).filter(x => fromId(x.id)).sort((a, b) => b.n - a.n || String(S.last[b.id]).localeCompare(String(S.last[a.id]))); }
  /* 놀이 달력: 최근 5주(월~일) */
  function calHTML() {
    const t = new Date(), dow = (t.getDay() + 6) % 7, set = new Set(S.days), cells = [];
    for (let i = 34; i >= 0; i--) { const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() + (6 - dow) - i), k = dstr(d), g = S.log[k], n = g ? g[0] : 0, fut = k > today();
      const lv = n >= 30 ? 4 : n >= 20 ? 3 : n >= 10 ? 2 : n || set.has(k) ? 1 : 0;
      cells.push(`<i class="c${lv}${k === today() ? " now" : ""}${fut ? " fut" : ""}" title="${d.getMonth() + 1}월 ${d.getDate()}일${n ? ` · ${n}문제` : ""}">${d.getDate()}</i>`); }
    const wk = [...Array(dow + 1)].map((_, i) => S.log[dstr(new Date(t.getFullYear(), t.getMonth(), t.getDate() - i))]).filter(Boolean), n = wk.reduce((a, x) => a + x[0], 0), ok = wk.reduce((a, x) => a + x[1], 0);
    return `<div class="pl-cal"><p>${n ? `이번 주 <b>${n}문제</b> · 정답률 <b>${Math.round(ok / n * 100)}%</b>` : "이번 주는 아직 쉬는 중이에요"}</p><div>${["월","화","수","목","금","토","일"].map(x => `<em>${x}</em>`).join("")}${cells.join("")}</div></div>`;
  }
  /* 뿌리 깊이 내리기: 층과 그림 */
  const LAYER = [[0,"겉흙","#c79a6b"],[5,"속흙","#a8754a"],[10,"자갈층","#8c7f78"],[15,"바위틈","#6f7488"],[25,"땅속 샘","#4f8fb8"]];
  const layer = d => { let i = LAYER.length - 1; while (d < LAYER[i][0]) i--; return LAYER[i]; };
  function soil(d, hurt) {
    const U = 16, G = 46, cam = Math.max(0, G + d * U - 72), y = v => v - cam, x = k => 160 + Math.sin(k * .62) * 20;
    let bg = `<rect x="-160" width="640" height="${Math.max(0, y(G))}" fill="#cdeaf7"/>`;
    LAYER.forEach((l, i) => { const a = y(G + l[0] * U), b = i + 1 < LAYER.length ? y(G + LAYER[i + 1][0] * U) : 400; if (b > 0 && a < 104) bg += `<rect x="-160" y="${a}" width="640" height="${b - a + 1}" fill="${l[2]}"/>`; });
    let st = ""; for (let k = Math.max(0, d - 6); k < d + 7; k++) for (const s of [0, 1, 2, 3, 4]) { const px = (k * 197 + s * 131) % 620 - 150, py = y(G + 10 + k * U + s * 3); if (Math.abs(px - 160) > 46) st += k >= 25 ? `<path d="M${px},${py} q3,6 0,8 q-3,-2 0,-8Z" fill="#d5f1ff" opacity=".8"/>` : `<ellipse cx="${px}" cy="${py}" rx="${4 + (k + s) % 4}" ry="${3 + s % 2}" fill="#fff" opacity=".22"/>`; }
    const pts = []; for (let k = Math.max(0, d - 8); k <= d; k++) pts.push([x(k), y(G - 6 + k * U)]);
    const path = pts.map((p, i) => i ? `C${pts[i - 1][0]},${pts[i - 1][1] + 8} ${p[0]},${p[1] - 8} ${p[0]},${p[1]}` : `M${p[0]},${p[1]}`).join(" "), tip = pts[pts.length - 1];
    const side = pts.slice(0, -1).map((p, i) => [p, Math.max(0, d - 8) + i]).filter(([p, k]) => k > 0).map(([p, k]) => `<path d="M${p[0]},${p[1]} q${k % 2 ? 14 : -14},2 ${k % 2 ? 24 : -24},12" fill="none" stroke="#f6dcae" stroke-width="3" stroke-linecap="round"/>`).join("");
    const seed = y(G) > -40 ? `<g transform="translate(${x(0)},${y(G - 6)})"><path d="M0,-12 q-1,-8 -13,-9 q1,10 13,9 q1,-10 13,-9 q-1,10 -13,9" fill="#7ed05c" stroke="#2a2030" stroke-width="2.5" stroke-linejoin="round"/><circle r="13" fill="#e3a45f" stroke="#2a2030" stroke-width="3"/><circle cx="-4.5" cy="-1" r="1.9" fill="#2a2030"/><circle cx="4.5" cy="-1" r="1.9" fill="#2a2030"/><path d="${hurt ? "M-4,6 q4,-4 8,0" : "M-4,4 q4,4 8,0"}" fill="none" stroke="#2a2030" stroke-width="2" stroke-linecap="round"/></g>` : "";
    return `<svg class="pl-soil" viewBox="-160 0 640 104" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bg}${st}${d ? `<path d="${path}" fill="none" stroke="#2a2030" stroke-width="10" stroke-linecap="round"/>${side}<path d="${path}" fill="none" stroke="#f6dcae" stroke-width="5.5" stroke-linecap="round"/><circle cx="${tip[0]}" cy="${tip[1]}" r="5" fill="#fff3d6" stroke="#2a2030" stroke-width="2.5"/>` : ""}${seed}</svg>`;
  }
  function grow() { const n = rooted(); let i = GROW.length - 1; while (n < GROW[i][0]) i--; const x = GROW[i + 1]; return {n, i, name:GROW[i][1], next:x ? x[1] : "", left:x ? x[0] - n : 0, pct:x ? (n - GROW[i][0]) / (x[0] - GROW[i][0]) * 100 : 100}; }
  function plant(i, mood) {
    const K = 'stroke="#2a2030" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"', leaf = (x, y, r, s = 1) => `<path transform="translate(${x},${y}) rotate(${r}) scale(${s})" d="M0,0 Q10,-17 30,-12 Q23,5 0,0Z" fill="#7ed05c" ${K}/>`;
    const roots = ["M60,112 V124","M53,110 Q48,120 40,123","M67,110 Q72,120 80,123","M47,106 Q36,113 24,114","M73,106 Q84,113 96,114"].slice(0, i + 1).map(d => `<path d="${d}" fill="none" ${K}/>`).join("");
    const top = i === 0 ? `<path d="M60,74 q-2,-7 3,-11" fill="none" ${K}/>`
      : i === 1 ? `<path d="M60,74 V58" fill="none" ${K}/>${leaf(60, 58, 0)}${leaf(60, 58, 0, 1).replace("scale(1)", "scale(-1,1)")}`
      : i === 2 ? `<path d="M60,74 V34" fill="none" ${K}/>${leaf(60, 58, 0, .9)}${leaf(60, 52, 0).replace("scale(1)", "scale(-.9,.9)")}${leaf(60, 36, -8)}${leaf(60, 36, 8).replace("scale(1)", "scale(-1,1)")}`
      : `<path d="M60,76 V44" fill="none" stroke="#2a2030" stroke-width="13" stroke-linecap="round"/><path d="M60,76 V44" fill="none" stroke="#b9824f" stroke-width="7" stroke-linecap="round"/><path d="M60,${i > 3 ? 4 : 12} q20,-4 24,12 q18,6 9,21 q-6,15 -24,10 q-9,7 -18,0 q-18,5 -24,-10 q-9,-15 9,-21 q4,-16 24,-12Z" fill="#7ed05c" ${K}/>${i > 3 ? [[44,24],[74,20],[60,36],[84,36],[36,38]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ff7a6b" stroke="#2a2030" stroke-width="2.5"/>`).join("") : ""}`;
    return `<svg class="pl" viewBox="0 0 120 130" aria-hidden="true"><ellipse cx="60" cy="112" rx="57" ry="17" fill="#8a5a34" opacity=".42"/>${roots}${top}<circle cx="60" cy="92" r="20" fill="#e3a45f" ${K}/><circle cx="53" cy="90" r="2.8" fill="#2a2030"/><circle cx="67" cy="90" r="2.8" fill="#2a2030"/><path d="${mood === "sad" ? "M55,100 q5,-4 10,0" : "M54,97 q6,6 12,0"}" fill="none" stroke="#2a2030" stroke-width="2.8" stroke-linecap="round"/><circle cx="47" cy="96" r="3" fill="#ff9c8a" opacity=".7"/><circle cx="73" cy="96" r="3" fill="#ff9c8a" opacity=".7"/></svg>`;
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
      <div class="st-num"><b>${streak()}</b><span>일째 이어 가는 중</span></div>
      <div class="st-num"><b>${seenCount("story")}</b><span>/ ${stories} 이야기 읽음</span></div>
      <div class="st-num"><b>${seenCount("toon")}</b><span>/ ${toons} 그림 이야기 봄</span></div>
      <div class="st-num"><b>${total ? Math.round(S.tally.ok / total * 100) : 0}%</b><span>정답률 (${total}문제)</span></div>
    </div>${colRows}`;
  }

  /* ── 화면 ── */
  function mount(el, opt = {}) {
    const PLAY = [["fact","?!","진짜일까, 설일까","떠도는 유래의 정체를 밝혀요"],["old","옛","옛말 맞히기","몇백 년 전 말은 지금의 무엇?"],["hanja","漢","한자 뿌리 찾기","말 속에 숨은 뜻을 골라요"],["trap","!","함정 피하기","금일, 사흘… 속기 쉬운 말"]];
    const EASY = [["meaning","단어 → 뜻"],["word","뜻 → 단어"],["root","뿌리 고르기"]];
    const NAMES = {daily:"오늘의 뿌리 캐기", due:"다시 보기", deep:"뿌리 깊이 내리기", weak:"틀린 말 다시 풀기", mine:"넣은 말로 풀기", cf:"헷갈리는 말", s_daily:"오늘의 맞춤법", ...Object.fromEntries(Object.entries(CATS).map(([k, c]) => ["s_" + k, c[1]])), ...Object.fromEntries([...PLAY.map(p => [p[0], p[2]]), ...EASY])};
    const first = opt.start === "mix" ? "daily" : opt.start;
    const st = {mode: first === "spell" || NAMES[first] ? first : "home", r: null};
    const taleNo = m => { const x = /^s_t(\d+)$/.exec(m || ""); return x ? +x[1] : -1; };
    if (first === "s_tale" || TL()[taleNo(first)]) st.mode = first;
    const homeOf = m => taleNo(m) >= 0 ? (TL()[taleNo(m)].g ? "spell" : "tale") : m.startsWith("s_") ? "spell" : ["due","weak","mine"].includes(m) ? "saved" : "home", BACK = {home:"말놀이 처음으로", spell:"맞춤법 처음으로", tale:"이야기 고르기", saved:"단어장으로"};
    const LIVES = 3, SEC = 15; let timer = 0;
    const stopTimer = () => { clearInterval(timer); timer = 0; };
    /* 시간은 문제가 보일 때만 흐른다(다른 앱에 다녀오면 멈춰 있음) */
    function runTimer() {
      stopTimer(); const r = st.r; let last = performance.now();
      timer = setInterval(() => {
        if (!el.isConnected || st.r !== r || r.picked !== null) return stopTimer();
        const now = performance.now(), gap = now - last; last = now; if (document.hidden || gap > 1500) return;
        r.left -= gap; const b = el.querySelector(".pl-time i"), s = el.querySelector(".pl-sec");
        if (b) { b.style.width = Math.max(0, r.left / SEC / 10) + "%"; b.classList.toggle("hot", r.left < 5000); } if (s) s.textContent = Math.max(0, Math.ceil(r.left / 1000));
        if (r.left <= 0) { stopTimer(); answer(-1); }
      }, 100);
    }
    const deepNow = r => r.items[r.n] = typeof r.items[r.n] === "string" ? fromId(r.items[r.n]) : r.items[r.n];
    function answer(k) {
      const r = st.r, it = r.items[r.n]; if (!it || r.picked !== null) return;
      const ok = k === it.ans; r.picked = k; r.marks.push(ok ? 1 : 0); if (ok) r.score++; else r.miss.push(it.id);
      if (r.deep && !ok) r.life--;
      if (r.deep && r.score > S.deep) { S.deep = r.score; r.best = true; }
      if (r.daily) Object.assign(S[r.daily], {n:r.n + 1, ok:r.score, miss:r.miss.slice(), marks:r.marks.slice()});
      if (k >= 0) record(it.id, ok); else { markDay(); save(); }          // 시간이 다 된 것은 틀린 말로 적지 않는다
      render();
      if (r.deep && ok) { const n = r.n; setTimeout(() => { if (el.isConnected && st.r === r && r.n === n) next(); }, 1300); return; }
      const nx = el.querySelector("[data-next]"); if (nx) { nx.focus({preventScroll:true}); const b = nx.getBoundingClientRect().bottom, lim = innerHeight - 96; if (b > lim) window.scrollBy(0, b - lim); }
    }
    function next() { const r = st.r; r.n++; r.picked = null; r.left = SEC * 1000; if (r.deep && r.life <= 0) r.over = true; render(); if (opt.scroll) window.scrollTo(0, 0); }
    async function share() {
      const r = st.r, url = location.origin + location.pathname, m = r.marks || [], line = m.length === r.items.length ? "\n" + m.map(x => x ? "🟢" : "🔴").join("") : "";
      const text = r.deep ? `말뿌리 뿌리 깊이 내리기\n🌱 ${r.score}m, ‘${layer(r.score)[1]}’까지 내려갔어요!` : `말뿌리 ${NAMES[st.mode]}\n🌱 ${r.items.length}문제 중 ${r.score}개 정답${line}`;
      const b = el.querySelector("[data-share]"), say = t => { if (b) b.textContent = t; };
      try { if (navigator.share) { await navigator.share({text:`${text}\n${url}`}); return; } await navigator.clipboard.writeText(`${text}\n${url}`); say("복사했어요"); }
      catch (e) { if (e && e.name === "AbortError") return; say("이 기기에서는 나누기를 할 수 없어요"); }
    }
    function start(mode, again) {
      stopTimer(); st.mode = mode;
      if (mode === "s_tale") { st.r = null; return render(); }
      if (taleNo(mode) >= 0) { const i = taleNo(mode); st.r = !again && TK && TK.i === i && (!TK.over || TK.away) ? TK : makeTale(i, TK && TK.i === i ? TK.ks : []); TK = st.r; TK.away = false; return render(); }
      if (mode === "deep") { st.r = {items:round("deep"), n:0, score:0, picked:null, miss:[], marks:[], deep:true, life:LIVES, left:SEC * 1000, over:false}; st.g0 = grow().i; KEEP = null; return render(); }
      st.r = DAYS[mode] ? openDaily(mode) : (!again && KEEP && KEEP.mode === mode && KEEP.r.n < KEEP.r.items.length && KEEP.r.n + (KEEP.r.picked === null ? 0 : 1) > 0) ? KEEP.r : {items: round(mode).filter(Boolean), n:0, score:0, picked:null, miss:[], marks:[]};
      st.g0 = grow().i; if (!DAYS[mode]) KEEP = {mode, r:st.r}; render();
    }
    function viewHome() {
      const due = dueIds().filter(x => !isSp(x) && !isCf(x)).length, d = daily(), g = grow(), k = streak(), nw = wrongCount();
      return `<button class="pl-day" data-st="daily"><span class="pl-t"><em>${k ? `${k}일째 이어 가는 중` : "하루 10문제"}</em><b>오늘의 뿌리 캐기</b>
            <i>${!d ? (due ? `다시 볼 말 ${Math.min(due, 4)}개와 새 문제를 섞었어요` : "여러 놀이에서 골고루 골랐어요") : d.done ? `오늘은 다 캤어요. ${d.total}개 가운데 ${d.ok}개 정답!` : `${d.n}개까지 풀었어요. 이어서 해요`}</i>
            <span class="pl-go">${!d ? "캐러 가기" : d.done ? "결과 다시 보기" : `이어서 하기 ${d.n} / ${d.total}`}</span></span>${plant(g.i)}</button>
        <div class="pl-two">
          <button data-saved="1"><span>틀린 말</span><b>${nw}</b><i>${nw ? "단어장에 모아 두었어요" : "아직 없어요"}</i></button>
          <div><span>뿌리내린 말</span><b>${g.n}</b><i>${g.next ? `${g.left}개 더 모으면 ${g.next}` : "다 자랐어요"}</i><u><s style="width:${g.pct}%"></s></u></div></div>
        <button class="pl-deep" data-st="deep">${soil(Math.min(S.deep, 3))}<span><b>뿌리 깊이 내리기</b><i>15초 안에 답하고, 세 번 틀리면 끝나요</i><em>${S.deep ? `내 기록 ${S.deep}m · ${layer(S.deep)[1]}` : "첫 기록에 도전!"}</em></span></button>
        <h3 class="st-h">골라서 놀기</h3>
        <div class="pl-games">${PLAY.map(([m, c, l, s]) => `<button data-st="${m}"><em>${c}</em><b>${l}</b><i>${s}</i></button>`).join("")}</div>
        <h3 class="st-h">가볍게 한 판</h3>
        <div class="st-modes">${EASY.map(([m, l]) => `<button data-st="${m}">${l}</button>`).join("")}</div>
        <h3 class="st-h">놀이 달력</h3>${calHTML()}
        <h3 class="st-h">나의 기록</h3>${progressHTML()}
        <p class="st-note">날을 두고 세 번 맞힌 말은 ‘뿌리내린 말’이 돼요. 기록은 이 기기의 브라우저에만 저장됩니다.</p>`;
    }
    /* ── 맞춤법 탭 ── */
    function viewSpell() {
      if (!SP().length) return `<div class="cf-qbox"><p>맞춤법 문제를 받지 못했어요. 인터넷 연결을 확인하고 다시 열어 주세요.</p><button class="cf-btn primary" data-reload="1">다시 받기</button></div>`;
      const d = daily("s_daily"), due = dueIds().filter(x => isSp(x) || isCf(x)).length, nw = wrongCount(), all = SP().length, got = SP().filter(q => (S.box["sp:" + q[0]] || 0) > 0 && !(S.wrong["sp:" + q[0]] && S.box["sp:" + q[0]] < 2)).length;
      return `<button class="pl-day sp" data-st="s_daily"><span class="pl-t"><em>하루 10문제</em><b>오늘의 맞춤법</b>
            <i>${!d ? (due ? `다시 볼 문제 ${Math.min(due, 4)}개와 새 문제를 섞었어요` : "일곱 가지 까닭에서 골고루 골랐어요") : d.done ? `오늘은 다 했어요. ${d.total}개 가운데 ${d.ok}개 정답!` : `${d.n}개까지 풀었어요. 이어서 해요`}</i>
            <span class="pl-go">${!d ? "풀러 가기" : d.done ? "결과 다시 보기" : `이어서 하기 ${d.n} / ${d.total}`}</span></span><span class="sp-ox" aria-hidden="true"><s>되요</s><b>돼요</b></span></button>
        <div class="pl-two">
          <button data-saved="1"><span>틀린 말</span><b>${nw}</b><i>${nw ? "단어장에 모아 두었어요" : "아직 없어요"}</i></button>
          <div><span>맞힌 문제</span><b>${got.toLocaleString()}</b><i>모두 ${all.toLocaleString()}문제</i><u><s style="width:${got / all * 100}%"></s></u></div></div>
        ${TL().length ? `<button class="tl-card" data-st="s_tale"><span class="tl-doc" aria-hidden="true"><i>호랑이는 산에서</i><i><s>몇일</s>을 굶어</i><i>배가 고팠어요.</i><svg viewBox="0 0 60 60"><circle cx="25" cy="25" r="17" fill="rgba(255,255,255,.55)" stroke="#2a2030" stroke-width="5"/><path d="M38,38 L53,53" stroke="#2a2030" stroke-width="8" stroke-linecap="round"/></svg></span><span class="tl-t"><b>옛이야기 속 틀린 말 찾기</b><i>이야기를 읽으며 틀린 말 네 개를 찾아요</i><em>${taleDone() ? `${talesOf("").length}편 가운데 ${taleDone()}편 해결` : `이야기 ${talesOf("").length}편`}</em></span></button>` : ""}
        <h3 class="st-h">까닭별로 풀기</h3>
        <div class="pl-games sp">${Object.entries(CATS).map(([k, c]) => `<button data-st="s_${k}"><em>${c[0]}</em><b>${c[1]}</b><i>${c[2]}</i><small>${SP().filter(ofCat(k)).length}문제</small></button>`).join("")}
          <button data-mix="1"><em>찾</em><b>헷갈리는 말 찾기</b><i>사전에서 짝으로 견줘 봐요</i></button></div>
        ${viewScenes()}
        <p class="st-note">규칙은 국립국어원 한글 맞춤법과 표준국어대사전을 따르고, 풀이는 말뿌리에서 직접 썼어요.</p>`;
    }
    /* ── 옛이야기 속 틀린 말 찾기 ── */
    const talesOf = g => TL().map((t, i) => ({t, i})).filter(x => g === "*" ? x.t.g : (x.t.g || "") === g);   // "" 옛이야기, "*" 상황별 모두
    const taleDone = (g = "") => talesOf(g).filter(x => S.tale[x.i]).length;
    const glass = n => `<span class="tl-gl" role="img" aria-label="돋보기 ${n}개">${[0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < n ? "" : "off"}"><circle cx="10" cy="10" r="6.5"/><path d="M15,15 L21,21"/></svg>`).join("")}</span>`;
    function viewTales() {
      if (!TL().length) return `<div class="cf-qbox"><p>이야기를 받지 못했어요. 인터넷 연결을 확인하고 다시 열어 주세요.</p><button class="cf-btn primary" data-reload="1">다시 받기</button></div>`;
      const nx = nextTale(-1, "");
      return `<div class="cf-head"><h2>틀린 말 찾기</h2><p>옛이야기를 읽다가 틀리게 적힌 말이 보이면 눌러요. 다시 하면 다른 곳이 틀려 나와요.</p></div>
        <button class="cf-btn primary tl-go" data-st="s_t${nx}">‘${esc(TL()[nx].w)}’ 읽기</button>
        <div class="tl-list">${talesOf("").map(({t, i}) => `<button data-st="s_t${i}"><span class="tl-pic" ${opt.hasToon && opt.hasToon(t.w) ? `data-cv="${esc(t.w)}"` : ""}></span><b>${esc(t.w)}</b>${S.tale[i] ? glass(S.tale[i]) : "<i>아직 안 읽음</i>"}</button>`).join("")}</div>
        <p class="st-note">줄거리는 말뿌리의 이야기를 따랐고, 글과 대사는 새로 꾸몄어요.</p>`;
    }
    /* 같은 묶음에서 아직 못 푼 다음 편. 상황별은 그 상황을 다 풀었으면 다음 상황으로 */
    function nextTale(i, g) {
      const L = talesOf(g).map(x => x.i), after = [...L.filter(j => j > i), ...L.filter(j => j <= i)], un = after.find(j => !S.tale[j] && j !== i);
      if (un !== undefined) return un;
      if (g && g !== "*") { const o = talesOf("*").map(x => x.i), a = [...o.filter(j => j > i), ...o.filter(j => j <= i)]; return a.find(j => !S.tale[j] && j !== i) ?? a[0]; }
      return after[0];
    }
    const sceneOf = g => (window.SCENES || []).find(x => x[0] === g);
    const viewScenes = () => !talesOf("*").length ? "" : `<h3 class="st-h">상황별 틀린 말 찾기</h3>
        <div class="pl-games sp tl-sc">${SCENES.map(([g, c, l, s]) => { const n = talesOf(g).length, d = taleDone(g); return n ? `<button data-st="s_t${nextTale(-1, g)}"><em>${c}</em><b>${l}</b><i>${s}</i><small>${d ? `${n}편 가운데 ${d}편 해결` : `글 ${n}편`}</small></button>` : ""; }).join("")}</div>`;
    function viewTale(r) {
      const left = 4 - r.found.length, txt = (w, bad) => esc(w.pre + (bad ? w.b : w.a) + w.post);
      const word = (w, a, b) => {
        if (w.a === undefined) return `<button class="tw${r.tried.includes(a + "." + b) ? " miss" : ""}" data-tw="${a}.${b}" ${r.over ? "disabled" : ""}>${esc(w.t)}</button>`;
        if (!w.bad) return `<button class="tw${r.tried.includes(a + "." + b) ? " miss" : ""}" data-tw="${a}.${b}" ${r.over ? "disabled" : ""}>${txt(w, false)}</button>`;
        const hit = r.found.includes(w.k);
        return hit || r.over ? `<span class="tw-ok${hit ? "" : " lost"}">${esc(w.pre)}<s>${esc(w.b)}</s> <b>${esc(w.a)}</b>${esc(w.post)}</span>` : `<button class="tw" data-tw="${a}.${b}">${txt(w, true)}</button>`; };
      const all = r.rows.flat().filter(w => w.bad), pic = r.over && opt.pic && opt.hasToon(r.w) ? opt.pic(r.w) : "";
      return `<div class="pl-top tl-top">${glass(r.life)}<b>${r.g && sceneOf(r.g) ? `<small>${esc(sceneOf(r.g)[2])}</small>` : ""}${esc(r.w)}</b><span class="tl-n" role="img" aria-label="네 개 가운데 ${r.found.length}개 찾음">${r.found.length} / 4</span></div>
      <div class="cf-qbox tl-box">
        <div class="cf-qnum">${r.over ? (left ? `네 개 가운데 ${r.found.length}개를 찾았어요` : r.life === 3 ? "한 번도 안 틀리고 다 찾았어요!" : "모두 찾았어요!") : `틀린 말이 ${left}개 ${r.found.length ? "남았어요" : "숨어 있어요"}`}</div>
        <div class="tl-text">${r.rows.map((row, a) => `<p class="${r.hint === a && !r.over ? "hint" : ""}">${row.map((w, b) => word(w, a, b)).join(" ")}</p>`).join("")}</div>
        ${r.over ? `<div class="tl-why">${all.map(w => `<div class="${r.found.includes(w.k) ? "" : "lost"}"><s>${esc(w.b)}</s> <b>${esc(w.a)}</b><p>${esc(w.c)}</p></div>`).join("")}</div>
        ${left ? `<button class="tl-note" data-saved="1">못 찾은 말 ${left}개를 단어장의 ‘틀린 말’에 모아 두었어요 →</button>` : ""}
        ${pic ? `<div class="pl-fb"><button class="pl-pic" data-toon="${esc(r.w)}">${pic}<span>‘${esc(r.w)}’ 그림 이야기 보기</span></button></div>` : ""}
        <div class="cf-qfoot"><button class="cf-btn" data-again="${st.mode}">다시 찾기</button><button class="cf-btn primary" data-st="s_t${nextTale(r.i, r.g)}">${r.g ? "다음 글" : "다음 이야기"}</button></div>`
        : `<div class="tl-msg" role="status">${r.msg ? `<b class="${r.msg[0] ? "cf-good" : "cf-bad"}">${esc(r.msg[1])}</b> ${esc(r.msg[2])}` : "틀리게 적힌 말을 눌러 보세요. 맞는 말을 누르면 돋보기가 하나 줄어요."}</div>
        <div class="cf-qfoot"><button class="cf-btn" data-hint="1" ${r.life < 2 || r.hint >= 0 ? "disabled" : ""}>${r.hint >= 0 ? "색칠한 줄을 살펴봐요" : r.life < 2 ? "힌트를 쓸 돋보기가 없어요" : "힌트 보기 (돋보기 1개)"}</button></div>`}
      </div>`;
    }
    function tapWord(key) {
      const r = st.r; if (!r || r.over || r.tried.includes(key)) return; const [a, b] = key.split(".").map(Number), w = r.rows[a][b];
      const g = S.log[today()] = S.log[today()] || [0, 0]; g[0]++;
      if (w.bad) { r.found.push(w.k); const id = `tl:${r.i}|${w.k}`; if (S.wrong[id]) mark(id, true); g[1]++; S.tally.ok++; if (r.hint === a) r.hint = -1; r.msg = [1, `${w.b} → ${w.a}`, w.c]; }
      else { r.life--; r.tried.push(key); S.tally.no++; r.msg = [0, "앗, 바르게 적힌 말이에요.", `‘${(w.a === undefined ? w.t : w.pre + w.a + w.post).replace(/[“”‘’.,!?]/g, "")}’ 그대로가 맞아요.`]; }
      endTale(r);
    }
    function endTale(r) {
      if (r.found.length === 4) { r.over = true; S.tale[r.i] = Math.max(S.tale[r.i] || 0, r.life); } else if (r.life <= 0) { r.over = true; r.ks.filter(k => !r.found.includes(k)).forEach(k => mark(`tl:${r.i}|${k}`, false)); }
      markDay(); save(); render();
      if (r.over && opt.scroll) { const e = el.querySelector(".tl-why"); if (e) { const y = e.getBoundingClientRect(); if (y.top > innerHeight - 220) window.scrollBy({top:y.top - innerHeight + 320, behavior:"smooth"}); } }
    }
    function useHint() { const r = st.r; if (r.over || r.life < 2 || r.hint >= 0) return; r.life--; r.hint = r.rows.findIndex(row => row.some(w => w.bad && !r.found.includes(w.k))); r.msg = [1, "힌트!", "색칠한 줄에 틀린 말이 있어요."]; render(); }
    function viewDeepEnd(r) {
      const l = layer(r.score), nx = LAYER.find(x => x[0] > r.score), miss = [...new Set(r.miss.map(wordOf))].filter(w => w && opt.onToon && opt.hasToon(w));
      return `<div class="cf-qbox cf-end pl-end">${soil(r.score, r.score < 5)}
        <div class="cf-score">${r.score}m 내려갔어요</div>
        <p>${r.best ? "<b>새 기록이에요!</b><br>" : `내 기록은 ${S.deep}m예요.<br>`}‘${l[1]}’까지 닿았어요.${nx ? ` ${nx[0] - r.score}m만 더 가면 ‘${nx[1]}’!` : " 더 깊은 층은 없어요. 대단해요!"}</p>
        ${miss.length ? `<div class="pl-miss"><span>놓친 말의 이야기</span><div>${miss.map(w => `<button class="chip" data-toon="${esc(w)}">${esc(w)}</button>`).join("")}</div></div>` : ""}
        <div class="cf-qfoot"><button class="cf-btn" data-share="1">결과 나누기</button><button class="cf-btn primary" data-again="deep">다시 도전</button></div></div>`;
    }
    function viewDeep(r) {
      if (r.over || r.n >= r.items.length) return viewDeepEnd(r);
      const it = deepNow(r), done = r.picked !== null, good = r.picked === it.ans, long = it.type === "fact" || it.type === "trap";
      return `<div class="pl-top"><span class="pl-life" role="img" aria-label="남은 목숨 ${r.life}개">${[0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < r.life ? "" : "off"}"><path d="M12,21 C4,16 2,12 2,8.5 A5,5 0 0 1 12,6.5 A5,5 0 0 1 22,8.5 C22,12 20,16 12,21Z"/></svg>`).join("")}</span><b>${r.score}m <small>${layer(r.score)[1]}</small></b><span class="pl-sec">${Math.max(0, Math.ceil(r.left / 1000))}</span></div>
      ${soil(r.score, done && !good)}
      <div class="pl-time"><i style="width:${Math.max(0, r.left / SEC / 10)}%"></i></div>
      <div class="cf-qbox">
        <div class="cf-qnum">${esc(NAMES[it.type] || "")}</div>
        ${it.type === "fact" ? `<div class="pl-say"><b>${esc(it.word)}</b><p>${esc(it.q)}</p></div>` : `<div class="cf-q">${esc(it.q).replace("( )", '<span class="cf-blank">(  )</span>')}</div>`}
        <div class="cf-opts ${long ? "long" : ""} ${it.type === "fact" ? "fact" : ""}">${it.opts.map((o, k) => `<button class="cf-opt ${done ? (k === it.ans ? "ok" : k === r.picked ? "no" : "") : ""}" data-pick="${k}" ${done ? "disabled" : ""}>${esc(o)}${done && k === it.ans ? '<span class="pl-ok"> ✓</span>' : ""}</button>`).join("")}</div>
        ${done ? `<div class="pl-fb" role="status"><b class="${good ? "cf-good" : "cf-bad"}">${good ? "1m 더 깊이!" : r.picked < 0 ? "시간이 다 됐어요." : "아쉬워요."}</b> ${good ? "" : `<span>${esc(plain(it.explain))}</span>`}</div>
        ${good ? "" : `<div class="cf-qfoot"><button class="cf-btn primary" data-next="1">${r.life > 0 ? "계속 내려가기" : "결과 보기"}</button></div>`}` : ""}
      </div>`;
    }
    function viewEnd(r) {
      const g = grow(), n = r.items.length, miss = [...new Set(r.miss.map(wordOf))].filter(w => w && opt.onToon && opt.hasToon(w));
      return `<div class="cf-qbox cf-end pl-end">${plant(g.i, r.score * 2 < n ? "sad" : "")}
        <div class="cf-score">${n}문제 중 ${r.score}개 정답</div>
        <p>${g.i > st.g0 ? `<b>‘${g.name}’로 자랐어요!</b><br>` : ""}${r.score === n ? "모두 맞혔어요! 뿌리가 튼튼해요." : r.score * 2 < n ? "괜찮아요. 틀린 말은 내일 다시 만나요." : "틀린 말은 내일, 맞힌 말은 며칠 뒤에 다시 만나요."}</p>
        ${miss.length ? `<div class="pl-miss"><span>놓친 말의 이야기</span><div>${miss.map(w => `<button class="chip" data-toon="${esc(w)}">${esc(w)}</button>`).join("")}</div></div>` : ""}
        <div class="cf-qfoot"><button class="cf-btn" data-share="1">결과 나누기</button><button class="cf-btn primary" data-${DAYS[st.mode] || (st.mode === "due" && !dueIds().length) ? 'st="home"' : `again="${st.mode}"`}>${st.mode === "daily" ? "다른 놀이 하러 가기" : st.mode === "s_daily" ? "까닭별로 더 풀기" : st.mode === "due" && !dueIds().length ? "단어장으로" : "한 판 더"}</button></div></div>`;
    }
    function viewQuiz() {
      const r = st.r;
      if (r.deep) return viewDeep(r);
      if (!r.items.length) return `<div class="cf-qbox"><p>${st.mode === "due" ? "오늘 다시 볼 문제가 없어요." : st.mode === "weak" ? "틀린 말이 없어요." : st.mode === "mine" ? "단어장에 넣은 말이 아직 없어요." : "문제를 만들 수 있는 단어가 아직 없어요."}</p><button class="cf-btn primary" data-st="home">${BACK[homeOf(st.mode)]}</button></div>`;
      if (r.n >= r.items.length) return viewEnd(r);
      const it = r.items[r.n], done = r.picked !== null, good = r.picked === it.ans, pic = done && it.word && opt.pic ? opt.pic(it.word) : "";
      const mixed = !st.mode.startsWith("s_") || st.mode === "s_daily", hideKind = mixed && !done && (it.type === "sp" || it.type === "cf");   // 섞어 풀 때 갈래 이름은 답을 고른 뒤에(힌트가 되지 않게)
      const kind = hideKind ? "맞춤법" : it.kind || NAMES[it.type] || NAMES[st.mode], sp = it.type === "sp", pair = done && sp && !it.word && opt.pair ? opt.pair(it.right) : null, long = !sp && it.type !== "cf" && it.type !== "old" && it.type !== "word" && it.type !== "hanja";
      return `<div class="pl-bar" role="img" aria-label="${r.items.length}문제 중 ${r.n + 1}번째"><i style="width:${(r.n + (done ? 1 : 0)) / r.items.length * 100}%"></i></div>
      <div class="cf-qbox">
        <div class="cf-qnum">${esc(kind)} · ${r.n + 1} / ${r.items.length}</div>
        ${it.type === "fact" ? `<div class="pl-say"><b>${esc(it.word)}</b><p>${esc(it.q)}</p></div>` : `<div class="cf-q">${esc(it.q).replace("( )", '<span class="cf-blank">(  )</span>')}</div>`}
        <div class="cf-opts ${long ? "long" : ""} ${it.type === "fact" ? "fact" : ""}">${it.opts.map((o, k) => `<button class="cf-opt ${done ? (k === it.ans ? "ok" : k === r.picked ? "no" : "") : ""}" data-pick="${k}" ${done ? "disabled" : ""}>${esc(o)}${done && k === it.ans ? '<span class="pl-ok"> ✓</span>' : ""}</button>`).join("")}</div>
        ${done ? `<div class="pl-fb" role="status" tabindex="-1"><b class="${good ? "cf-good" : "cf-bad"}">${good ? "정답!" : "아쉬워요."}</b> <span>${esc(plain(it.explain))}</span>${sp ? `${it.tip ? `<p class="sp-tip"><b>기억법</b>${esc(it.tip)}</p>` : ""}${it.ex ? `<p class="sp-ex">예) ${esc(it.ex)}</p>` : ""}` : ""}${pic ? `<button class="pl-pic" data-toon="${esc(it.word)}">${pic}<span>${sp ? `왜 이렇게 쓸까? ‘${esc(it.word)}’ 이야기` : `‘${esc(it.word)}’ 이야기 보기`}</span></button>` : ""}</div>
        <div class="cf-qfoot">${sp ? `<button class="cf-btn ${S.keep.includes(it.id) ? "on" : ""}" data-keep="${it.id}">${S.keep.includes(it.id) ? "★ 단어장에 넣음" : "☆ 단어장에 넣기"}</button>` : ""}${pair ? `<button class="cf-btn" data-cf="${pair}">왜 이렇게 쓸까?</button>` : ""}${sp ? "" : it.word && !pic && opt.onWord ? `<button class="cf-btn" data-word="${esc(it.word)}">‘${esc(it.word)}’ 깊이 읽기</button>` : it.cf && opt.onCf ? `<button class="cf-btn" data-cf="${it.cf}">짝 카드 보기</button>` : ""}
          <button class="cf-btn primary" data-next="1">${r.n + 1 < r.items.length ? "다음" : "결과 보기"}</button></div>` : ""}
      </div>`;
    }
    function render() {
      el.innerHTML = `<div class="st">
        ${st.mode === "home" ? `<div class="cf-head"><h2>뿌리 캐기</h2><p>왜 이런 말이 됐을까? 말의 뿌리를 맞혀 봐요.</p></div>` : st.mode === "spell" ? `<div class="cf-head"><h2>맞춤법</h2><p>왜 그렇게 쓸까? 까닭을 알면 외울 것이 줄어요.</p></div>` : `<button class="st-back" data-st="home">← ${BACK[homeOf(st.mode)]}</button>`}
        ${st.mode === "home" ? viewHome() : st.mode === "spell" ? viewSpell() : st.mode === "s_tale" ? viewTales() : taleNo(st.mode) >= 0 ? viewTale(st.r) : viewQuiz()}</div>`;
      const on = (sel, fn) => el.querySelectorAll(sel).forEach(b => b.onclick = () => fn(b));
      on("[data-st]", b => { if (b.dataset.st === "home") return opt.onHome(homeOf(st.mode)); opt.onStart ? opt.onStart(b.dataset.st) : start(b.dataset.st); });
      on("[data-share]", share); on("[data-tw]", b => tapWord(b.dataset.tw)); on("[data-hint]", useHint);
      if (st.mode === "s_tale" && opt.covers) opt.covers();
      on("[data-saved]", () => opt.onHome("saved")); on("[data-mix]", () => opt.onCf("")); on("[data-reload]", () => location.reload());
      on("[data-keep]", b => { const id = b.dataset.keep; S.keep = S.keep.includes(id) ? S.keep.filter(x => x !== id) : [...S.keep, id]; save(); const k = S.keep.includes(id); b.classList.toggle("on", k); b.textContent = k ? "★ 단어장에 넣음" : "☆ 단어장에 넣기"; });
      on("[data-again]", b => { start(b.dataset.again, true); if (opt.scroll) window.scrollTo(0, 0); });
      on("[data-word]", b => opt.onWord(b.dataset.word));
      on("[data-toon]", b => { if (TK) TK.away = true; opt.onToon(b.dataset.toon); });
      on("[data-cf]", b => opt.onCf(b.dataset.cf));
      on("[data-pick]", b => answer(+b.dataset.pick));
      on("[data-next]", next);
      if (st.mode === "deep" && st.r && st.r.picked === null && !st.r.over) runTimer();
    }
    mineIds = opt.mine || []; if (st.mode !== "home" && st.mode !== "spell") start(st.mode); else render();
    return {render, start};
  }
  let mineIds = [], TK = null;         // TK: 읽던 옛이야기(그림 이야기를 보고 돌아와도 이어서)
  /* ── 단어장: 틀린 말과 넣은 맞춤법 ── */
  const wrongIds = () => Object.keys(S.wrong).filter(id => (S.box[id] || 0) < 3);
  const wrongCount = () => wrongIds().length;
  const needSpell = () => wrongIds().some(isSp) || S.keep.length > 0 || dueIds().some(isSp);
  function forget(id) { delete S.wrong[id]; delete S.box[id]; delete S.due[id]; delete S.last[id]; save(); }
  function unkeep(id) { S.keep = S.keep.filter(x => x !== id); save(); }
  /* 목록에 쓸 모양으로: 맞춤법은 바른말과 틀린 꼴, 나머지는 말 이름 */
  function info(id) {
    if (isSp(id)) { const r = spRow(id); const ask = r && !r[5].includes("( )"); return r && {id, ask, t:ask ? r[5] : r[6][r[7]], x:ask ? "" : r[6].filter((o, k) => k !== r[7]).join(", "), s:r[8], tip:r[9], ex:r[10], kind:"맞춤법"}; }
    if (isCf(id)) { const q = makeCfQ(id), c = q && CF().find(x => x.id === q.cf); return c && {id, t:c.pair.map(p => p.w.replace(/\s*✕\s*$/, "")).join(" / "), s:c.key, kind:"헷갈리는 말", cf:c.id}; }
    const n = wordOf(id), w = W().find(x => x.w === n); return w && {id, t:n, s:w.short, kind:"뿌리", w:n};
  }
  const wrongList = () => { const seen = new Set(); return wrongIds().sort((a, b) => String(S.last[b] || "").localeCompare(String(S.last[a] || "")) || S.wrong[b] - S.wrong[a]).map(id => { const x = info(id); return x && {...x, n:S.wrong[id]}; }).filter(Boolean).filter(x => { const k = x.w || x.id; if (seen.has(k)) return false; seen.add(k); return true; }); };
  let KEEP = null;   // 풀다가 이야기를 보고 돌아와도 이어서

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

  return {record, enroll, seen, hasSeen: (kind, w) => !!S.seen[kind + ":" + w], dueCount: () => dueIds().length, dueRoot: () => dueIds().filter(x => !isSp(x) && !isCf(x)).length, daily, grow, plant, loadSpell, loadTale, needSpell, wrongCount, wrongList, forget, keep: () => S.keep.slice(), keepList: () => S.keep.map(info).filter(Boolean), unkeep, streak, mount, toonScript, progressHTML};
})();
