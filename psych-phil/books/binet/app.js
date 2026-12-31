/* 🧩 지능의 발달 · 아이의 생각과 배움을 이해하는 법 — app logic (100% offline) */
(function () {
  'use strict';

  var BNT = window.BNT || {};
  var PARTS = BNT.PARTS || {};
  var CH = BNT.CHAPTERS || [];
  var CARDS = BNT.CARDS || [];
  var QUIZ = BNT.QUIZ || [];
  var BADGES = BNT.BADGES || [];
  var TOC = BNT.TOC || [];
  var TOC_SECS = BNT.TOC_SECS || [];
  var STRUCT = BNT.STRUCT || null;
  var FULL = BNT.FULLREAD || {};
  var STATS = BNT.STATS || { jin: '진단', cheuk: '측정', hae: '해석', sil: '실천' };
  var STAT_KEYS = ['jin', 'cheuk', 'hae', 'sil'];

  var CH_BY = {}, CARD_BY = {}, QUIZ_BY = {}, BADGE_BY = {};
  CH.forEach(function (c) { CH_BY[c.id] = c; });
  CARDS.forEach(function (c) { CARD_BY[c.id] = c; });
  QUIZ.forEach(function (q) { QUIZ_BY[q.id] = q; });
  BADGES.forEach(function (b) { BADGE_BY[b.id] = b; });

  var SCENE_ALT = {"M01":"딥 틸 빛 오래된 병원 복도, 책상 위에 나란히 놓인 네 장의 진단서와 서로 다른 이름표, 그 앞에서 고개를 갸웃하는 의사와 아이 — 같은 아이, 네 가지 진단","M02":"딥 틸 빛 서재의 책상 위에 높이 쌓인 옛 의학 책들과 저마다 다른 색의 이름표, 그 사이에서 돋보기로 아이를 살피는 학자, 세이지 빛 창가 — 분류의 홍수","M03":"세 갈래 길이 갈라지는 딥 틸 빛 회랑, 한 길에는 해부도와 두개골, 한 길에는 책과 성적표, 한 길에는 시험 종이와 작은 구슬을 든 아이 — 세 가지 방법","M04":"금빛 등잔 아래 마주 앉은 학자와 아이, 아이의 대답을 적는 공책과 엉뚱한 대답을 가리키는 깃펜, 멀리 책이 가득한 서가 — 판단이라는 능력","M05":"딥 틸 빛 긴 탁자 위에 쉬운 것에서 어려운 것으로 차례로 놓인 서른 개의 작은 시험 도구들 — 구슬끈, 색종이, 동전, 상자, 그림 카드 — 그 끝에 선 학자","M06":"세이지 빛 파리 초등학교 교무실, 한 살씩 줄지어 선 작은 의자와 탁자 위의 색종이와 동전, 창밖으로 보이는 교정의 아이들 — 정상아의 눈금","M07":"딥 틸 빛 시설의 조용한 방, 키가 큰 열두 살 아이와 작은 네 살 아이가 나란히 서 있고 그 위로 눈금자가 반쯤 걸린 장면 — 수준과 나이","M08":"금빛 등잔 아래 놓인 높은 나이 탑, 아이가 한 층씩 오르며 통과한 검사에 금빛 별이 하나씩 붙는 장면, 옆에서 기록하는 학자 — 정신 연령","M09":"세이지 빛 유치원 교실, 눈·코·입을 가리키는 세 살 아이, 무거운 상자 두 개를 달아 보는 다섯 살 아이, 세 가지 심부름을 안고 오는 여섯 살 아이 — 세 살에서 여섯 살","M10":"딥 틸 빛 교실, 그림에서 빠진 곳을 찾는 일곱 살 아이, 스무에서 거꾸로 세는 여덟 살 아이, 무게가 다른 다섯 개의 추를 차례로 놓는 아홉 살 아이 — 일곱 살에서 아홉 살","M11":"금빛 오후, 세 단어로 문장을 짓는 열 살 아이, 터무니없는 문장을 가리키며 웃는 열한 살 아이, 접은 종이의 구멍을 상상해 그리는 열세 살 아이 — 열 살에서 열세 살","M12":"딥 틸 빛 역의 자동 저울 옆에 놓인 해석되지 않은 시험지와 기호들, 그 앞에서 현미경을 닦는 학자의 손과 등잔 — 자동 저울이 아니다","M13":"금빛 서재, 나란히 놓인 두 권의 공책 — 한 권에는 길게 자란 나뭇가지, 다른 한 권에는 똑바로 선 자 — 그 위에 놓인 매듭과 터무니없는 문장 조각","M14":"딥 틸 빛 작업대, 척도에서 덜려 나온 검사 카드 더미와 다듬어 새로 놓인 다섯 개의 카드, 옆에서 카드를 세어 맞추는 학자 — 천구백십일년의 개정","M15":"세이지 빛 학교 복도, 성적표와 지능 검사 기록이 나란히 걸린 게시판, 열닷새를 표시한 작은 달력과 모래시계 — 학업 수준과 재검사","M16":"금빛 저녁 파리의 두 학교 — 부유한 집 창가의 책장과 가난한 골목의 작은 교실이 나란히 보이고, 그 사이로 아이들의 웃음과 말소리가 흐르는 장면 — 환경과 결론"};
  var AUDIO_TEXT = {"M01_1":"한 아이가 첫 진단서에는 우둔아, 둘째에는 백치, 셋째에는 둔재, 넷째에는 퇴행아로 적혀 왔다.","M01_2":"인상은 때로는 맞고 때로는 틀리며, 늘 임의와 변덕과 무관심의 성격을 지니고 있다.","M02_1":"증상을 실제로 알아보고 구별할 수 있도록 적어 놓은 분류는 하나도 없었다.","M02_2":"백치는 병이 아니라, 능력이 드러나지 못한 상태다.","M03_1":"의학적 방법은 간접적이고, 심리학적 방법은 지금 이 순간의 지능 상태를 재려 하기에 가장 직접적이다.","M03_2":"경험이 없는 검사자는 말을 너무 많이 하고, 아이를 길로 이끌어 놓고도 자기가 도왔다는 것을 모른다.","M04_1":"기억은 판단과 구별되며 독립적이다. 판단이 좋고 기억이 나쁜 사람도, 그 반대인 사람도 있다.","M04_2":"잘 판단하고, 잘 이해하고, 잘 추리하는 것 — 이것이 지능의 본질적인 활동이다.","M05_1":"가장 낮은 지적 수준에서 출발해 평균적인 정상 지능에 이르기까지, 점점 어려워지는 시험을 한 줄로 늘어세운다.","M05_2":"스무 분을 넘기지 않고, 읽기나 쓰기로 맞히는 시험은 두지 않는다 — 재려는 것은 배운 지식이 아니라 타고난 지능이다.","M06_1":"지금까지 아이의 지능 발달을 정밀하고 자세하게 적어 둔 연구는 없었다.","M06_2":"세 살과 다섯 살 사이에는 어마어마한 거리가 놓여 있다.","M07_1":"지적 수준과 더불어 아이의 나이, 이 두 가지 요인을 함께 보아야 한다.","M07_2":"아이에 대해 미리 알고 하는 것은 어떠한 검사에서도 알지 못하는 것이 공정한 검사의 조건이다.","M08_1":"아이는 가르침을 받으러 온 것이 아니라, 자신의 정신 능력을 판정받으러 왔다.","M08_2":"한 나이의 검사를 모두 통과하면 그중 하나를 틀려도 좋다고 보고, 통과한 가장 높은 나이를 그 아이의 정신 연령으로 삼는다.","M09_1":"세 살 아이는 눈, 코, 입을 가리키고 그림 속 사물의 이름을 대지만, 숫자 두 개를 따라 하는 데에도 겨우 이른다.","M09_2":"여섯 살이 되면 세 가지 심부름을 한꺼번에 해내고, 아침과 저녁을 가려 말할 수 있다.","M10_1":"여덟 살이 되면 스무에서 영까지 거꾸로 세고, 기억 속에서 두 사물을 견주고, 받아쓰기를 한다.","M10_2":"쓰임을 넘어선 정의를 내리기란, 사물을 자기 필요와의 관계로만 보던 아이가 사물 자체를 보기 시작했다는 뜻이다.","M11_1":"터무니없는 말을 고치게 하는 검사는 아홉 살에는 거의 아무도, 열 살에는 네 명 중 한 명, 열한 살에는 절반이 해낸다.","M11_2":"열세 살의 검사를 모두 통과한 아이는 그 나이보다 더 나을 수도 있다. 그러나 얼마나 더 나은지는 우리 검사가 보여 주지 못한다.","M12_1":"결과는 온갖 주석을 빼고 나면 아무 값도 없다. 그것은 해석되어야 한다.","M12_2":"우리는 한 아이의 지능을 오직 여러 검사를 합한 총합으로만 정할 수 있다.","M13_1":"지능의 성숙은 나이에 따라 자라는 것이고, 지능의 올바름은 그것과 다른 것이다.","M13_2":"우리가 재는 것은 훨씬 더 복잡한 무엇이다. 그 결과는 순수한 지능만이 아니라 배움과 언어와 환경이 뒤섞인 것이다.","M14_1":"지능이 아니라 미리 배운 것을 묻는 검사, 곧 자기 나이 말하기와 손가락 세기와 요일 외기는 덜어 낸다.","M14_2":"이 검사들은 최선이 아니다. 우리 뒤에 이 일을 이어받을 사람들은 더 나은 것을 찾을 것이다.","M15_1":"지능이 뚜렷하게 뛰어난 아이가 공부에서 뒤지는 일은 없고, 지능이 뚜렷하게 낮은 아이가 앞서는 일도 없다.","M15_2":"열닷새 뒤에 다시 검사하면 아이들은 평균하여 두 가지 검사를 더 해낸다.","M16_1":"아이를 오래 볼수록 자기 판단이 맞는지 점점 자신이 없어진다.","M16_2":"한 번의 검사는 아무것도 말하지 않는다. 그러나 다섯이나 여섯 개의 검사는 무언가를 말한다."};

  var CAT_NAME = { P1: '지능을 재는 새 방법', P2: '정신 연령과 발달 단계', P3: '검사의 한계와 교육', I: '핵심 개념' };
  var PART_ICON = { P1: '🧭', P2: '🪜', P3: '🌱' };
  var CHIP_BASE = { all: '전체', P1: '🧭 지능을 재는 새 방법', P2: '🪜 정신 연령과 발달 단계', P3: '🌱 검사의 한계와 교육', I: '🧭 핵심 개념' };
  var DEFAULT_NAME = '아이의 마음을 읽는 어른';

  var MAXS = CH.length * 3;
  var CARD_N = CARDS.length;
  var QUIZ_N = QUIZ.length;

  var K = {
    prog: 'bnt.progress', read: 'bnt.read', quiz: 'bnt.quiz', quizWrong: 'bnt.quizWrong',
    badges: 'bnt.badges', certName: 'bnt.certName', certDate: 'bnt.certDate', sound: 'bnt.sound'
  };

  /* ── storage (with in-memory fallback when localStorage is blocked) ── */
  var mem = {};
  function lsGet(k) {
    try { var v = localStorage.getItem(k); if (v != null) return v; } catch (e) {}
    return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null;
  }
  function lsSet(k, v) { mem[k] = String(v); try { localStorage.setItem(k, String(v)); } catch (e) {} }
  function lsDel(k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) {} }
  function jget(k, def) {
    var v = lsGet(k); if (v == null) return def;
    try { var o = JSON.parse(v); return o == null ? def : o; } catch (e) { return def; }
  }
  function jset(k, v) { lsSet(k, JSON.stringify(v)); }

  function loadQuiz() {
    var ans = jget(K.quiz, {});
    if (!ans || typeof ans !== 'object' || Array.isArray(ans)) ans = {};
    var wrong = jget(K.quizWrong, []);
    if (!Array.isArray(wrong)) wrong = [];
    wrong = wrong.filter(function (id) { return !!QUIZ_BY[id]; });
    return { ans: ans, wrong: wrong };
  }
  function saveQuiz() { jset(K.quiz, S.quiz.ans); jset(K.quizWrong, S.quiz.wrong); }
  function getStr(k) { var v = jget(k, ''); return typeof v === 'string' ? v : ''; }

  var S = { prog: {}, read: {}, quiz: { ans: {}, wrong: [] }, badges: {}, certName: '', certDate: '', sound: true };
  function loadState() {
    var p = jget(K.prog, {}); S.prog = (p && typeof p === 'object' && !Array.isArray(p)) ? p : {};
    var r = jget(K.read, {}); S.read = (r && typeof r === 'object' && !Array.isArray(r)) ? r : {};
    S.quiz = loadQuiz();
    var b = jget(K.badges, {}); S.badges = (b && typeof b === 'object' && !Array.isArray(b)) ? b : {};
    S.certName = getStr(K.certName);
    S.certDate = getStr(K.certDate);
    S.sound = lsGet(K.sound) !== '0';
  }

  var ui = { tab: 'hub', part: 'P1', filter: 'all', chapMode: 'all' };
  var play = null;
  var quizRun = null;

  /* ── helpers ─────────────────────────────── */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function hide(el, h) { if (!el) return; if (h) el.hidden = true; else el.hidden = false; }
  /* ── 라틴·그리스 표제는 그대로 표시 (한자 후리가나 없음) ── */
  function hasHanja(s) { return false; }
  function hjHtml(s) { return esc(String(s == null ? '' : s)); }
  function todayStr() {
    var d = new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }
  function emblem(seal, cat) {
    var cls = cat === 'I' ? 'cI' : 'c' + cat;
    var s = String(seal == null ? '' : seal);
    var fs = s.length <= 1 ? 42 : s.length === 2 ? 30 : s.length === 3 ? 24 : s.length === 4 ? 19 : s.length === 5 ? 16 : 13;
    var y = s.length <= 1 ? 64 : 61;
    var stx = '<text class="ech" x="50" y="' + y + '" text-anchor="middle" font-size="' + fs + '">' + esc(s) + '</text>';
    return '<svg class="emb ' + cls + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle class="efill" cx="50" cy="50" r="40"/>' +
      '<circle class="ering" cx="50" cy="50" r="45"/>' +
      '<circle class="edot" cx="50" cy="50" r="38.5"/>' +
      stx + '</svg>';
  }
  function starsHTML(n) {
    var h = '<span class="stars" role="img" aria-label="별 ' + n + '개">';
    for (var i = 1; i <= 3; i++) h += '<span class="' + (i <= n ? 'on' : 'off') + '">★</span>';
    return h + '</span>';
  }
  function doneIds() { return CH.filter(function (s) { return S.prog[s.id] && S.prog[s.id].stars >= 1; }).map(function (s) { return s.id; }); }
  function totalStars() { return doneIds().reduce(function (a, id) { return a + (S.prog[id].stars || 0); }, 0); }
  function readCount() { return CARDS.filter(function (c) { return S.read[c.id]; }).length; }
  function quizStats() {
    var ans = S.quiz.ans || {}, solved = 0, correct = 0;
    for (var k in ans) { if (Object.prototype.hasOwnProperty.call(ans, k)) { solved++; if (ans[k]) correct++; } }
    return { solved: solved, correct: correct };
  }

  /* ── toast ───────────────────────────────── */
  var toastQ = [], toastTimer = null;
  function queueToast(msg) { toastQ.push(msg); if (!toastTimer) nextToast(); }
  function queueToastFront(msg) { toastQ.unshift(msg); if (!toastTimer) nextToast(); }
  function nextToast() {
    var el = $('toast');
    if (!el) { toastQ = []; toastTimer = null; return; }
    if (!toastQ.length) { toastTimer = null; el.hidden = true; el.classList.remove('show'); return; }
    el.textContent = toastQ.shift(); el.hidden = false;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    toastTimer = setTimeout(function () { toastTimer = null; nextToast(); }, 2300);
  }

  /* ── audio (M01~M16: one clean MP3 per step quote, 32 files) ── */
  var AUDIO = (function () {
    var el = null, cur = null;
    function ensureMain() {
      if (!el) { try { el = new Audio(); el.preload = 'auto'; } catch (e) { el = null; } }
      return el;
    }
    function stop() {
      if (el) { try { el.onended = null; el.onerror = null; el.pause(); el.currentTime = 0; } catch (e) {} }
      cur = null;
      btnSync();
    }
    function isOn(sid, step) {
      return !!(cur && cur.sid === sid && cur.step === step && el && !el.paused && !el.ended);
    }
    function btnSync() {
      var bs = document.querySelectorAll('[data-audio-btn]');
      for (var i = 0; i < bs.length; i++) {
        var sid = bs[i].getAttribute('data-audio-btn');
        var step = parseInt(bs[i].getAttribute('data-audio-step') || '0', 10);
        var on = isOn(sid, step);
        bs[i].textContent = on ? '⏹ 정지' : '🔊 명대사 듣기';
        bs[i].classList.toggle('on', on);
        bs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
    }
    function play(sid, step, force) {
      var key = sid + '_' + (step + 1);
      if (typeof AUDIO_TEXT[key] !== 'string') return false;
      if (!force && !S.sound) return false;
      var a = ensureMain();
      if (!a) return false;
      stop();
      cur = { sid: sid, step: step };
      a.onended = function () { if (cur && cur.sid === sid && cur.step === step) { cur = null; btnSync(); } };
      a.onerror = function () { if (cur && cur.sid === sid && cur.step === step) { cur = null; btnSync(); } };
      try { a.src = 'audio/' + key + '.mp3'; } catch (e) { cur = null; btnSync(); return false; }
      try {
        var p = a.play();
        if (p && typeof p.then === 'function') p['catch'](function () { if (cur && cur.sid === sid && cur.step === step) { cur = null; btnSync(); } });
      } catch (e) { cur = null; btnSync(); return false; }
      btnSync();
      return true;
    }
    function toggle(sid, step) {
      if (isOn(sid, step)) { stop(); return false; }
      return play(sid, step, true);
    }
    return { play: play, stop: stop, toggle: toggle, sync: btnSync, isOn: isOn };
  })();

  /* ── Web Audio SFX (zero extra files · 청동 종·목탁 · 대나무 마디 · 낮은 북) ─────── */
  var SFX = (function () {
    var ctx = null, AC, live = [];
    function isSoundOn() { return !!S.sound; }
    function ensure() {
      if (!isSoundOn()) return null;
      try {
        if (AC === undefined) AC = window.AudioContext || window.webkitAudioContext || null;
        if (!AC) return null;
        if (ctx && ctx.state === 'closed') ctx = null;
        if (!ctx) ctx = new AC();
        if (ctx.state === 'suspended' && ctx.resume) { try { var p = ctx.resume(); if (p && typeof p.then === 'function') p['catch'](function () {}); } catch (e) {} }
        return ctx;
      } catch (e) { ctx = null; AC = null; return null; }
    }
    function bus(c, cutoff) {
      try {
        var f = c.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.setValueAtTime(cutoff, c.currentTime);
        f.connect(c.destination);
        return f;
      } catch (e) { return c.destination; }
    }
    function note(c, out, t, freq, dur, vol, type, glide, attack) {
      try {
        var o = c.createOscillator(), g = c.createGain();
        o.type = type || 'triangle';
        o.frequency.setValueAtTime(freq, t);
        if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + dur * 0.72);
        var at = Math.min(attack || 0.012, dur * 0.5);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + at);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(out || c.destination);
        live.push(o);
        o.onended = function () { var i = live.indexOf(o); if (i >= 0) live.splice(i, 1); };
        o.start(t); o.stop(t + dur + 0.04);
      } catch (e) {}
    }
    /* 청동 방울: 단단한 기본음과 비정수배 배음이 또렷하게 울림 */
    function bell(c, out, t, freq, dur, vol) {
      note(c, out, t, freq, dur, vol, 'sine', 0, 0.004);
      note(c, out, t, freq * 2.76, dur * 0.72, vol * 0.50, 'sine', 0, 0.003);
      note(c, out, t, freq * 5.40, dur * 0.45, vol * 0.26, 'sine', 0, 0.002);
      note(c, out, t, freq * 8.93, dur * 0.28, vol * 0.12, 'sine', 0, 0.002);
    }
    /* ✨ 용기의 선택: 잔잔한 청동 종과 단정한 오음 아르페지오 */
    function best() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 4200);
      note(c, out, t, 1180, 0.032, 0.13, 'square', 0, 0.001);
      note(c, out, t, 590, 0.050, 0.09, 'triangle', 0, 0.001);
      note(c, out, t + 0.12, 990, 0.030, 0.09, 'square', 0, 0.001);
      bell(c, out, t, 587.33, 1.4, 0.090);
      var ns = [293.66, 329.63, 392, 440, 587.33];
      for (var i = 0; i < ns.length; i++) {
        var s = t + 0.05 + i * 0.105, d = i === ns.length - 1 ? 0.46 : 0.28;
        note(c, out, s, ns[i], d, i === ns.length - 1 ? 0.16 : 0.12, 'triangle');
        note(c, out, s, ns[i] * 2, d * 0.7, 0.030, 'sine', 0, 0.02);
      }
    }
    /* 👌 괜찮은 선택: 대나무 마디를 두 번 두드리는 소리 */
    function okay() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 1900);
      note(c, out, t, 988, 0.055, 0.20, 'square', 0, 0.002);
      note(c, out, t, 494, 0.075, 0.14, 'triangle', 0, 0.002);
      note(c, out, t + 0.13, 880, 0.055, 0.17, 'square', 0, 0.002);
      note(c, out, t + 0.13, 440, 0.075, 0.12, 'triangle', 0, 0.002);
    }
    /* ⚠️ 아쉬운 선택: 낮은 북을 한 번 울림 (E2 → C2) */
    function bad() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 340);
      note(c, out, t, 82.41, 0.46, 0.24, 'sine', 55.0, 0.006);
      note(c, out, t, 123.47, 0.30, 0.11, 'triangle', 82.41, 0.006);
    }
    /* 3★ 만점: 청동 방울 + 오음 아르페지오 + 단단한 화음 (grand: 수료증 반짝임) */
    function win3(grand) {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 4200);
      var ns = [293.66, 329.63, 392, 440, 587.33];
      for (var i = 0; i < 5; i++) {
        var s = t + i * 0.10;
        note(c, out, s, ns[i], 0.36, 0.14, 'triangle');
        note(c, out, s, ns[i] * 2, 0.22, 0.035, 'sine', 0, 0.02);
      }
      var ct = t + 0.48, ch = [146.83, 220, 293.66, 440, 587.33, 880];
      for (var j = 0; j < ch.length; j++) note(c, out, ct, ch[j], 0.85, j < 2 ? 0.065 : 0.070, 'triangle', 0, 0.05);
      bell(c, out, ct, 587.33, 1.5, 0.080);
      if (grand) {
        note(c, out, ct + 0.16, 1174.66, 0.50, 0.042, 'sine', 0, 0.02);
        note(c, out, ct + 0.27, 1479.98, 0.50, 0.036, 'sine', 0, 0.02);
      }
    }
    /* 2★: 청동 방울 + 세 음 마무리 D4 → G4 → A4 */
    function win() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 3000);
      bell(c, out, t, 440, 1.0, 0.065);
      note(c, out, t, 293.66, 0.30, 0.15, 'triangle');
      note(c, out, t + 0.13, 392, 0.34, 0.16, 'triangle');
      note(c, out, t + 0.26, 440, 0.42, 0.17, 'triangle');
      note(c, out, t + 0.26, 880, 0.28, 0.032, 'sine', 0, 0.02);
    }
    function quizOk() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 4200);
      note(c, out, t, 587.33, 0.15, 0.15, 'triangle');
      note(c, out, t + 0.075, 880, 0.22, 0.17, 'triangle');
      note(c, out, t + 0.075, 1760, 0.16, 0.038, 'sine', 0, 0.015);
    }
    function quizBad() {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + 0.01, out = bus(c, 700);
      note(c, out, t, 146.83, 0.15, 0.21, 'sine', 0, 0.008);
      note(c, out, t + 0.14, 110, 0.24, 0.21, 'sine', 0, 0.008);
    }
    function cert() { win3(true); }
    function result(stars) {
      if (!isSoundOn()) return;
      ensure();
      var big = stars >= 3;
      setTimeout(function () { if (!isSoundOn()) return; if (big) win3(false); else win(); }, 60);
    }
    function halt() { for (var i = 0; i < live.length; i++) { try { live[i].stop(0); } catch (e) {} } live = []; }
    return { best: best, okay: okay, bad: bad, win3: win3, win: win, quizOk: quizOk, quizBad: quizBad, result: result, cert: cert, halt: halt };
  })();

  function refreshSoundUI() {
    var on = !!S.sound;
    var b1 = $('btnSound'), b2 = $('pSound');
    if (b1) {
      var ic = b1.querySelector('.si'), lb = b1.querySelector('.sl');
      if (ic) ic.textContent = on ? '🔊' : '🔇';
      if (lb) lb.textContent = on ? '소리 켜짐' : '소리 꺼짐';
      b1.setAttribute('aria-pressed', on ? 'true' : 'false'); b1.classList.toggle('off', !on);
    }
    if (b2) {
      b2.textContent = on ? '🔊' : '🔇';
      b2.setAttribute('aria-pressed', on ? 'true' : 'false'); b2.classList.toggle('off', !on);
    }
  }
  function toggleSound() {
    S.sound = !S.sound;
    lsSet(K.sound, S.sound ? '1' : '0');
    if (!S.sound) { AUDIO.stop(); SFX.halt(); }
    refreshSoundUI();
    queueToast(S.sound ? '🔊 소리를 켰어요' : '🔇 소리를 껐어요');
  }

  /* ── badges ──────────────────────────────── */
  function conceptRead() {
    return CARDS.filter(function (c) { return c.kind === 'concept' && S.read[c.id]; }).length;
  }
  function conceptTotal() {
    return CARDS.filter(function (c) { return c.kind === 'concept'; }).length;
  }
  function evaluateBadges() {
    var ids = doneIds();
    var stars = totalStars();
    var p3 = ids.filter(function (id) { return S.prog[id].stars === 3; }).length;
    function partDone(p) { return CH.filter(function (c) { return c.part === p; }).every(function (c) { return ids.indexOf(c.id) >= 0; }); }
    var qs = quizStats();
    var conds = {
      b_first: ids.length >= 1,
      b_p1: partDone('P1'), b_p2: partDone('P2'), b_p3: partDone('P3'),
      b_all: ids.length >= CH.length,
      b_star8: p3 >= 8,
      b_star24: stars >= 24,
      b_perfect: stars >= MAXS,
      b_read1: readCount() >= 1, b_read10: readCount() >= 10, b_read28: readCount() >= CARD_N,
      b_quiz1: qs.solved >= 1, b_quiz16: qs.correct >= Math.ceil(QUIZ_N / 2), b_quiz32: qs.correct >= QUIZ_N,
      b_concept: conceptRead() >= conceptTotal() && conceptTotal() > 0
    };
    var fresh = [];
    BADGES.forEach(function (b) {
      if (conds[b.id] === true && !S.badges[b.id]) { S.badges[b.id] = 1; fresh.push(b); }
    });
    if (fresh.length) {
      jset(K.badges, S.badges);
      fresh.forEach(function (b) { queueToast('🏅 배지 획득: ' + b.name); });
      renderBadges();
    }
  }
  function unlock(id) {
    var b = BADGE_BY[id]; if (!b || S.badges[id]) return;
    S.badges[id] = 1; jset(K.badges, S.badges);
    queueToast('🏅 배지 획득: ' + b.name);
    renderBadges();
  }
  function renderBadges() {
    var grid = $('badgeGrid'); if (!grid) return;
    var n = 0, h = '';
    BADGES.forEach(function (b) {
      var on = !!S.badges[b.id]; if (on) n++;
      h += '<div class="badge' + (on ? ' on' : '') + '"><div class="ic" aria-hidden="true">' + b.ic + '</div><b>' + esc(b.name) + '</b><span>' + esc(b.desc) + '</span></div>';
    });
    grid.innerHTML = h;
    $('badgeProg').textContent = n + ' / ' + BADGES.length + ' 획득';
  }

  /* ── hub ─────────────────────────────────── */
  function hubMeta(s, st, done) {
    return '<span class="meta">' + (s.core ? '<span class="ttag voice">★ 음성·전용화</span>' : '') + (s.tag ? '<span class="ttag">' + esc(s.tag) + '</span>' : '') +
      starsHTML(st) +
      (done ? '<span class="done-tag">' + (st === 3 ? '만점 완료' : '완료') + '</span>' : '') +
      '<span class="who">' + esc(s.hero) + '</span>' +
      '<span class="go">' + (done ? '다시 →' : '도전 →') + '</span></span>';
  }
  function renderHub() {
    var ids = doneIds(), stars = totalStars(), allDone = ids.length >= CH.length;
    $('hubStats').innerHTML =
      '<div class="stat"><b>' + stars + '/' + MAXS + '</b><span>모은 별</span></div>' +
      '<div class="stat"><b>' + ids.length + '/' + CH.length + '</b><span>완료 편</span></div>' +
      '<div class="stat"><b>' + readCount() + '/' + CARD_N + '</b><span>지능 백과</span></div>' +
      '<div class="stat"><b>' + quizStats().correct + '/' + QUIZ_N + '</b><span>퀴즈 정답</span></div>';

    var certBtn = $('btnCert');
    certBtn.hidden = !allDone;
    certBtn.classList.toggle('glow', stars >= MAXS);
    certBtn.textContent = stars >= MAXS ? '🏆 ' + MAXS + '/' + MAXS + ' 만점 수료증' : '🏆 완주 수료증';

    var segBtns = $('partSeg').querySelectorAll('button');
    for (var i = 0; i < segBtns.length; i++) {
      var on = segBtns[i].getAttribute('data-part') === ui.part;
      segBtns[i].classList.toggle('on', on);
      segBtns[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    var p = PARTS[ui.part];
    var list = CH.filter(function (s) { return s.part === ui.part; });
    var partStars = 0, partDoneN = 0;
    list.forEach(function (s) { var pr = S.prog[s.id]; if (pr && pr.stars >= 1) { partDoneN++; partStars += pr.stars; } });
    $('partTitle').textContent = PART_ICON[ui.part] + ' ' + p.name + ' — ' + p.theme;
    $('partProg').textContent = partDoneN + '/' + list.length + ' 완료 · ★ ' + partStars + '/' + (list.length * 3);
    $('partOne').textContent = p.one;

    var h = '';
    list.forEach(function (s) {
      var pr = S.prog[s.id];
      var st = (pr && pr.stars) || 0;
      var done = st >= 1;
      h += '<button class="mcard c' + s.part + '" type="button" data-open="' + s.id + '">' +
        '<span class="mthumb"><img src="img/' + (s.img || s.id) + '.jpg" alt="" width="480" height="270" loading="lazy" decoding="async"><span class="mcode"><b>' + s.id + '</b><span>' + esc(s.seal) + '</span></span></span>' +
        '<span class="mbody"><h3>' + hjHtml(s.title) + '<small class="hj-t">' + hjHtml(s.hanja) + '</small></h3>' +
        '<p class="hj-s">' + hjHtml(s.sub) + '</p>' + hubMeta(s, st, done) + '</span></button>';
    });
    $('missionList').innerHTML = h;
  }

  /* ── encyclopedia ────────────────────────── */
  function cardInner(c) {
    var h = '<div class="sealrow">' + emblem(c.seal, c.cat) + '<div><b class="hj-h">' + hjHtml(c.hanja || c.title) + '</b><span class="hj-s">' + hjHtml(c.sub) + '</span></div></div>';
    (c.blocks || []).forEach(function (b) {
      h += '<div class="cblock"><h4>' + esc(b.h) + '</h4><p' + (hasHanja(b.p) ? ' class="hjp"' : '') + '>' + hjHtml(b.p) + '</p></div>';
    });
    if (c.quote) h += '<div class="cquote">“' + hjHtml(c.quote.t) + '”<span>— ' + hjHtml(c.quote.s) + '</span></div>';
    if (c.modern) h += '<div class="modern"><b>오늘에 비춰 보면</b>' + hjHtml(c.modern) + '</div>';
    var sid = c.sid || null;
    var acts = '';
    if (sid && CH_BY[sid]) {
      var sc = CH_BY[sid];
      acts += '<button class="minibtn camp c' + sc.part + '" type="button" data-opensc="' + sid + '">▶ ' + sc.id + ' ' + esc(sc.title) + ' 편에 도전하기</button>';
    }
    if (acts) h += '<div class="cardacts">' + acts + '</div>';
    return h;
  }

  function sciMatch(c, f) {
    if (f === 'all') return true;
    if (f === 'I') return c.kind === 'concept';
    return c.cat === f;
  }
  function renderSci() {
    $('sciProg').textContent = '읽음 ' + readCount() + ' / ' + CARDS.length;
    var chips = $('sciChips').querySelectorAll('button');
    for (var i = 0; i < chips.length; i++) {
      var f = chips[i].getAttribute('data-filter');
      var on = f === ui.filter;
      chips[i].textContent = (CHIP_BASE[f] || '') + ' ' + CARDS.filter(function (c) { return sciMatch(c, f); }).length;
      chips[i].classList.toggle('on', on);
      chips[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    var list = CARDS.filter(function (c) { return sciMatch(c, ui.filter); });
    var h = '';
    list.forEach(function (c) {
      var rd = !!S.read[c.id];
      h += '<article class="scard c' + c.cat + '" id="card-' + c.id + '" data-card="' + c.id + '">' +
        '<button class="head" type="button" data-card-toggle="' + c.id + '" aria-expanded="false">' +
        '<span class="cat">' + CAT_NAME[c.cat] + '</span>' +
        '<span class="htxt"><h3>' + hjHtml(c.title) + '<small class="hj-t">' + hjHtml(c.hanja || '') + '</small></h3><span class="sub hj-s">' + hjHtml(c.sub) + '</span></span>' +
        '<span class="rd"' + (rd ? '' : ' hidden') + '>읽음</span><span class="chev" aria-hidden="true">▾</span></button>' +
        '<div class="inner" hidden></div></article>';
    });
    $('sciList').innerHTML = h;
  }

  function toggleCard(id, forceOpen) {
    var art = document.getElementById('card-' + id); if (!art) return false;
    var inner = art.querySelector('.inner'), btn = art.querySelector('.head'), chev = art.querySelector('.chev');
    var open = forceOpen === true ? true : inner.hidden;
    if (forceOpen === false) open = false;
    inner.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    chev.textContent = open ? '▴' : '▾';
    if (open) {
      if (!inner.getAttribute('data-built')) { inner.innerHTML = cardInner(CARD_BY[id]); inner.setAttribute('data-built', '1'); }
      markRead(id);
    }
    return open;
  }
  function markRead(id) {
    if (!CARD_BY[id] || S.read[id]) return;
    S.read[id] = 1; jset(K.read, S.read);
    var art = document.getElementById('card-' + id);
    if (art) { var rd = art.querySelector('.rd'); if (rd) rd.hidden = false; }
    $('sciProg').textContent = '읽음 ' + readCount() + ' / ' + CARDS.length;
    evaluateBadges();
    renderHub();
  }

  function goCard(id) {
    closePlay();
    setTab('sci');
    ui.filter = 'all';
    renderSci();
    var opened = toggleCard(id, true);
    if (opened) {
      (function () {
        var art = document.getElementById('card-' + id);
        if (!art) return;
        try { art.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { try { art.scrollIntoView(true); } catch (e2) {} }
      })();
      queueToast('📚 관련 편 카드를 열었어요');
    }
  }

  /* ── 《지능의 발달》 전 5장 구조 & 5항목 전체 목차 (3부 16편) ─────────────────── */
  function tocStories(t) {
    return (t.stories || []).filter(function (id) { return !!CH_BY[id]; });
  }
  var TOC_CIRC = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫', '⑬', '⑭', '⑮', '⑯', '⑰', '⑱', '⑲', '⑳'];
  /* 전 5장: 제1부 5편 · 제2부 6편 · 제3부 5편 = 16편 상자 */
  function structHtml() {
    if (!STRUCT || !STRUCT.items || !STRUCT.items.length) return '';
    var h = '<section class="tocfive tocbg" aria-labelledby="tfTitle">' +
      '<div class="tfHead"><h3 id="tfTitle">' + hjHtml(STRUCT.title) + '</h3><span class="tfTotal">' + esc(STRUCT.totalLabel) + '</span></div>' +
      '<p class="tfLead">' + hjHtml(STRUCT.lead) + '</p><ol class="tfList tfBagua">';
    STRUCT.items.forEach(function (it, idx) {
      h += '<li class="tfRow"><span class="tfN" aria-hidden="true">' + TOC_CIRC[it.n - 1] + '</span>' +
        '<b class="tfName"><span class="tfSym" aria-hidden="true">' + esc(it.symbol) + '</span>' + hjHtml(it.name) + '<small class="tfHj">' + hjHtml(it.hanja) + '</small></b>' +
        '<span class="tfGwon"><b>' + hjHtml(it.nature) + '</b></span>' +
        '<span class="tfDesc">' + esc(it.desc) + '</span></li>';
    });
    h += '</ol><p class="tfSum">' + esc(STRUCT.totalLabel) + ' · 전편 완판 <b>' + CH.length + '편</b> <span>(' + MAXS + '★ · 전 5장)</span></p></section>';
    return h;
  }
  /* 편명의 뜻과 번호로 꼽힌 가르침(삼가분진 세 기둥 · 신의를 보인 네 왕 · 정관의 세 거울 등)을 상자로 보여 준다.
     항목이 네 개를 넘으면(<details>) 접어 두고, 네 개 이하는 바로 펼쳐 보인다. */
  function tocSetHtml(t) {
    var sets = t.sets || [], h = '';
    for (var s = 0; s < sets.length; s++) {
      var set = sets[s], it = set.items || [];
      if (!it.length) continue;
      var its = '<div class="tocItX">', i;
      for (i = 0; i < it.length; i++) {
        its += '<span class="tocIt"><b aria-hidden="true">' + TOC_CIRC[i] + '</b>' + hjHtml(it[i]) + '</span>';
      }
      its += '</div>';
      if (it.length > 4) {
        h += '<details class="tocDet"><summary><span class="tocDetT">' + (set.h ? hjHtml(set.h) : '') + '</span>' +
          '<span class="tocDetC"><i class="tocO">' + it.length + '가지 · 펼쳐 보기</i><i class="tocS">접기</i></span>' +
          '<span class="tocAr" aria-hidden="true">▾</span></summary>' + its + '</details>';
      } else {
        h += '<div class="tocSet">' + (set.h ? '<p class="tocSetH">' + hjHtml(set.h) + '</p>' : '') + its + '</div>';
      }
    }
    return h;
  }
  function renderToc() {
    var box = $('tocList'); if (!box) return;
    var secs = TOC_SECS.length ? TOC_SECS : [{ key: 'S1', name: '제1부 · 지능을 재는 새 방법', hanja: 'CHAPTER I–II', note: '' }];
    var doneCh = 0, storyN = 0, stats = {}, h = structHtml();
    for (var s = 0; s < secs.length; s++) {
      var sec = secs[s], list = TOC.filter(function (t) { return t.sec === sec.key; });
      var dn = 0;
      list.forEach(function (t) { var ss = tocStories(t); if (ss.length) { dn++; storyN += ss.length; } });
      stats[sec.key] = { done: dn, n: list.length };
      doneCh += dn;
      h += '<section class="tocsec tocS' + esc(sec.key) + '" aria-labelledby="tocSh-' + esc(sec.key) + '">' +
        '<div class="tocSh"><h3 id="tocSh-' + esc(sec.key) + '">' + esc(sec.name) + ' (' + hjHtml(sec.hanja) + ') <small>— ' + list.length + '장</small></h3>' +
        '<span class="tocShB">✓ ' + dn + '/' + list.length + ' 수록</span></div>' +
        (sec.note ? '<p class="tocShNote">' + esc(sec.note) + '</p>' : '') +
        '<ol class="tocul">';
      list.forEach(function (t) {
        var ss = tocStories(t);
        h += '<li class="tocrow' + (ss.length ? ' has' : '') + '" data-ch="' + t.n + '">' +
          '<div class="tocTop"><span class="tocNum" aria-hidden="true">' + t.n + '</span>' +
          '<div class="tocBody"><h4 class="tocName">' + esc(t.ko) + '<span class="tocHj">' + hjHtml(t.hanja) + '</span>' + (t.pal ? '<span class="tocGwon tocPal" aria-hidden="true">' + esc(t.pal) + '</span>' : '') + '</h4></div>' +
          (ss.length ? '<span class="tocOk">✓ 수록</span>' : '') + '</div>' +
          (t.mean ? '<p class="tocMean"><span class="tocMeanK">뜻:</span> <span class="tocMeanT">' + hjHtml(t.mean) + '</span></p>' : '') +
          '<p class="tocDesc">' + esc(t.desc) + '</p>' +
          tocSetHtml(t);
        if (ss.length) {
          h += '<div class="tocPills">';
          ss.forEach(function (sid) {
            var sc = CH_BY[sid];
            h += '<button class="tocpill c' + sc.part + '" type="button" data-opensc="' + sid + '" aria-label="' + sc.id + ' ' + esc(sc.title) + ' 편 바로 열기"><b>' + sc.id + '</b> ' + esc(sc.title) + ' ▶</button>';
          });
          h += '</div>';
        }
        h += '</li>';
      });
      h += '</ol></section>';
    }
    box.innerHTML = h;
    var sum = $('tocSummary');
    if (sum) {
      var parts = [];
      for (var k = 0; k < secs.length; k++) { var st = stats[secs[k].key] || { done: 0, n: 0 }; parts.push(secs[k].name.replace(' · ', ' ') + ' ' + st.done + '/' + st.n); }
      sum.textContent = '《지능의 발달》 전 5장 · 목차 ' + TOC.length + '항목 모두 수록(' + CH.length + '편) · ' + MAXS + '★';
    }
  }
  function openToc() {
    var ov = $('tocOv'); if (!ov) return;
    ov.hidden = false;
    var sc = ov.querySelector('.ovscroll'); if (sc) sc.scrollTop = 0;
  }

  /* ── 📖 전체 한눈에 보기 (전 16편 스크롤 읽기, 읽기 전용 뷰 · 저장 키 없음) ─────────────── */
  var PART_BOOK = { P1: '제1부', P2: '제2부', P3: '제3부' };
  function frChapLabel(c) {
    var seg = String(c.era || '').split(' · ');
    return seg.length >= 2 ? seg[0] + ' · ' + seg[1] : (c.era || '');
  }
  function frFlowHtml() {
    var secs = TOC_SECS.length ? TOC_SECS : [];
    var lead = FULL.flowLead || (STRUCT && STRUCT.lead) || '';
    var h = '<section class="frflow" aria-labelledby="frFlowT">' +
      '<b id="frFlowT">' + esc(FULL.flowTitle || ('전 5장 ' + TOC.length + '항목 한눈에 흐름')) + '</b>' +
      (lead ? '<p class="frflow-lead">' + esc(lead) + '</p>' : '');
    if (secs.length) {
      for (var i = 0; i < secs.length; i++) {
        var sec = secs[i], pk = 'P' + (i + 1), p = PARTS[pk] || {};
        var list = TOC.filter(function (t) { return t.sec === sec.key; });
        h += '<div class="frfp c' + pk + '">' +
          '<div class="frfp-h"><b>' + PART_ICON[pk] + ' ' + esc(sec.name) + '</b><small>' + esc(sec.hanja || '') + '</small></div>' +
          (p.one ? '<p class="frfp-one">' + esc(p.one) + '</p>' : '') +
          '<ol>';
        list.forEach(function (t) {
          var ids = (t.stories || []).filter(function (id) { return !!CH_BY[id]; });
          h += '<li><span class="frfp-n">' + esc(t.pal || (t.n + '장')) + '</span>' +
            '<span class="frfp-t"><b>' + esc(t.ko) + '</b> — ' + esc(t.mean || '') + '</span>' +
            (ids.length ? '<span class="frfp-ids">' + ids.map(function (id) { return '<i>' + esc(id) + '</i>'; }).join('') + '</span>' : '') + '</li>';
        });
        h += '</ol></div>';
      }
    }
    h += '</section>';
    return h;
  }
  function frChapterHtml(c) {
    var p = PARTS[c.part] || {};
    var h = '<article class="frch c' + esc(c.part) + '" id="fr-ch-' + esc(c.id) + '" data-frch="' + esc(c.id) + '">' +
      '<div class="frch-top"><div class="frch-emb">' + emblem(c.seal, c.part) + '</div><div class="frch-tt">' +
      '<div class="frbadges"><span class="frbadge bk">' + PART_ICON[c.part] + ' ' + esc((PART_BOOK[c.part] || '') + ' · ' + (p.name || '')) + '</span>' +
      '<span class="frbadge ch">' + esc(frChapLabel(c)) + '</span><span class="frbadge id">' + esc(c.id) + '</span></div>' +
      '<h3>' + esc(c.title) + '</h3><p class="fren">' + esc(c.hanja || '') + '</p></div></div>' +
      '<p class="frsub">' + esc(c.sub || '') + '</p>';
    var qs = (c.steps || []).map(function (st) {
      return st.quote ? '<blockquote>“' + esc(st.quote) + '”<cite>— ' + esc(st.who || '') + '</cite></blockquote>' : '';
    }).join('');
    if (qs) h += '<div class="frq"><b>핵심 원문 인용</b>' + qs + '</div>';
    var ss = (c.steps || []).map(function (st, si) {
      return '<div class="frstep"><div class="frstep-t"><span>' + (si + 1) + '단계</span><b>' + esc(st.title || '') + '</b></div>' +
        '<p>' + esc(st.scene || '') + '</p>' + (st.key ? '<p class="frkey">💡 ' + esc(st.key) + '</p>' : '') + '</div>';
    }).join('');
    if (ss) h += '<div class="frsum"><b>상황과 핵심 내용</b>' + ss + '</div>';
    if (c.lesson || c.apply) {
      h += '<div class="frlesson"><b>오늘의 교훈</b>' +
        (c.lesson ? '<p class="frl-main">' + esc(c.lesson) + '</p>' : '') +
        (c.apply ? '<p class="frl-apply"><span>🌿 오늘의 실천</span>' + esc(c.apply) + '</p>' : '') + '</div>';
    }
    h += '<div class="frch-foot"><button class="frgo" type="button" data-opensc="' + esc(c.id) + '">이 편 자세히 열기 →</button></div></article>';
    return h;
  }
  function renderFullRead() {
    var box = $('frBody'); if (!box) return;
    var h = '<section class="frhero" aria-labelledby="frTitle">' +
      '<span class="frkick">' + esc(FULL.kicker || ('📖 전체 한눈에 보기 · ' + CH.length + '편')) + '</span>' +
      '<h2 id="frTitle">' + esc(FULL.title || '한눈에 읽기') + '</h2>' +
      (FULL.oneLine ? '<div class="frone"><b>한 줄 핵심</b><p>' + esc(FULL.oneLine) + '</p></div>' : '') +
      (FULL.about ? '<div class="frabout"><b>저자와 배경</b><p>' + esc(FULL.about) + '</p></div>' : '') +
      '</section>';
    h += frFlowHtml();
    ['P1', 'P2', 'P3'].forEach(function (pk, pi) {
      var p = PARTS[pk]; if (!p) return;
      var list = CH.filter(function (c) { return c.part === pk; });
      if (!list.length) return;
      h += '<section class="frpart c' + pk + '" id="fr-p-' + pk + '" aria-labelledby="fr-p-h-' + pk + '">' +
        '<header class="frpart-h"><span class="frpart-k">' + PART_ICON[pk] + ' ' + (pi + 1) + '번째 부 · ' + esc(p.theme || '') + '</span>' +
        '<h2 id="fr-p-h-' + pk + '">' + esc((PART_BOOK[pk] || '') + ' · ' + p.name) + '</h2>' +
        '<p>이야기 ' + list.length + '편 · ' + esc(list[0].id) + ' ~ ' + esc(list[list.length - 1].id) + '</p></header>';
      list.forEach(function (c) { h += frChapterHtml(c); });
      h += '</section>';
    });
    box.innerHTML = h;
  }
  function syncFrChips() {
    var sc = $('fullread'); if (!sc || sc.hidden) return;
    var bar = sc.querySelector('.frbar');
    var top = sc.getBoundingClientRect().top + (bar ? bar.offsetHeight : 0) + 24;
    var cur = 'P1';
    ['P1', 'P2', 'P3'].forEach(function (pk) {
      var el = document.getElementById('fr-p-' + pk);
      if (el && el.getBoundingClientRect().top <= top) cur = pk;
    });
    var bs = sc.querySelectorAll('[data-frjump]');
    for (var i = 0; i < bs.length; i++) {
      var on = bs[i].getAttribute('data-frjump') === 'fr-p-' + cur;
      bs[i].classList.toggle('on', on);
      bs[i].setAttribute('aria-current', on ? 'true' : 'false');
    }
  }
  var frTick = false;
  function onFullScroll() {
    if (frTick) return; frTick = true;
    (window.requestAnimationFrame || function (fn) { setTimeout(fn, 16); })(function () { frTick = false; syncFrChips(); });
  }
  function frJump(id) {
    var sc = $('fullread'), el = document.getElementById(id); if (!sc || !el) return;
    var bar = sc.querySelector('.frbar');
    var off = (bar ? bar.offsetHeight : 0) + 8;
    var y = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - off;
    sc.scrollTop = y < 0 ? 0 : y;
    syncFrChips();
  }
  function openFullRead() {
    var el = $('fullread'); if (!el) return;
    if (!el.getAttribute('data-built')) { renderFullRead(); el.setAttribute('data-built', '1'); }
    el.hidden = false;
    el.scrollTop = 0;
    syncFrChips();
  }
  function closeFullRead() {
    var el = $('fullread'); if (el) el.hidden = true;
  }

  /* ── quiz ────────────────────────────────── */
  /* ── quiz ────────────────────────────────── */
  function renderQuiz() {
    var qs = quizStats();
    var wrongN = S.quiz.wrong.length;
    var sum;
    if (qs.solved === 0) sum = '아직 퀴즈를 풀지 않았어요. 《지능의 발달》 ' + CH.length + '편과 지능 백과에서 배운 내용을 ' + QUIZ_N + '문항으로 확인해 보세요.';
    else sum = '지금까지 ' + qs.solved + '문항 풀이 · 정답 ' + qs.correct + '문항' + (wrongN ? ' · 다시 풀 오답 ' + wrongN + '문항' : ' · 오답 없음!');
    $('quizSummary').textContent = sum;
    var bw = $('btnQuizWrong');
    bw.hidden = wrongN === 0;
    bw.textContent = '🔁 오답만 다시 풀기 (' + wrongN + '문항)';
    $('quizHome').hidden = !!quizRun;

    var box = $('quizPlay');
    if (!quizRun) { box.innerHTML = ''; return; }
    if (quizRun.done) { box.innerHTML = quizResultHTML(); return; }
    var q = QUIZ_BY[quizRun.list[quizRun.idx]];
    var total = quizRun.list.length;
    var picked = quizRun.picked;
    var ok = picked !== null && picked === q.a;
    var pct = Math.round((quizRun.idx / total) * 100);
    var h = '<div class="qcard">' +
      '<div class="qprog"><i style="width:' + pct + '%"></i></div>' +
      '<div class="qtop"><span>' + (quizRun.mode === 'wrong' ? '오답 다시 풀기' : '지능 퀴즈') + ' · ' + (quizRun.idx + 1) + ' / ' + total + '</span><span class="qref">' + esc(q.ref || '') + '</span></div>' +
      '<div class="qtext">' + hjHtml(q.q) + '</div><div class="opts">';
    for (var i = 0; i < q.o.length; i++) {
      var cls = 'opt', dis = '';
      if (picked !== null) {
        if (i === q.a) cls += ' right';
        else if (i === picked) cls += ' wrong';
        else cls += ' dim';
        dis = ' disabled';
      }
      h += '<button class="' + cls + '" type="button" data-ans="' + i + '"' + dis + '><span class="num">' + (i + 1) + '</span><span>' + hjHtml(q.o[i]) + '</span></button>';
    }
    h += '</div>';
    if (picked !== null) {
      var last = quizRun.idx >= total - 1;
      h += '<div class="exp"><b>' + (ok ? '⭕ 정답이에요!' : '❌ 아쉬워요 — 정답은 ' + (q.a + 1) + '번') + '</b>' + hjHtml(q.ex) + '</div>' +
        '<button class="bigbtn acc" type="button" data-qnext="1">' + (last ? '결과 보기 →' : '다음 문제 →') + '</button>';
    }
    h += '</div>';
    box.innerHTML = h;
  }

  function quizResultHTML() {
    var total = quizRun.list.length, correct = quizRun.correct;
    var ratio = total ? correct / total : 0;
    var msg = ratio >= 0.9 ? '지능의 이치를 꿰뚫은 비네급이에요! 거의 다 맞혔어요.' : ratio >= 0.7 ? '훌륭해요! 조금만 더 다듬으면 만점이에요.' : ratio >= 0.5 ? '절반은 넘었어요. 오답만 다시 풀어 볼까요?' : '백과와 ' + CH.length + '편의 이야기를 다시 둘러보고 도전해 봐요.';
    var wrongItems = quizRun.list.filter(function (id) { return S.quiz.wrong.indexOf(id) >= 0; });
    var fixedAll = quizRun.mode === 'wrong' && wrongItems.length === 0;
    var h = '<div class="qcard qres">' +
      '<span class="tag" style="align-self:center;font-size:12.5px;font-weight:800;color:var(--red);background:var(--red-bg);border-radius:99px;padding:3px 11px">' + (quizRun.mode === 'wrong' ? '오답 다시 풀기 결과' : '퀴즈 결과') + '</span>' +
      '<div class="score">' + correct + '<small> / ' + total + '</small></div>' +
      '<p style="font-size:15.5px;font-weight:700;line-height:1.55">' + msg + '</p>';
    if (fixedAll) h += '<div class="qcelebrate">🎉 오답을 모두 바로잡았어요! 이제 오답이 없어요.</div>';
    if (wrongItems.length) {
      h += '<ul class="wronglist">' + wrongItems.map(function (id) { var q = QUIZ_BY[id]; return '<li><b>' + (q.a + 1) + '번</b>' + hjHtml(q.q) + '</li>'; }).join('') + '</ul>';
    } else if (!fixedAll) {
      h += '<p style="font-size:14px;color:var(--muted);font-weight:700">틀린 문제가 없어요. 완벽해요! 🎉</p>';
    }
    if (wrongItems.length) h += '<button class="bigbtn retry" type="button" data-qagain="wrong">🔁 오답만 다시 풀기 (' + wrongItems.length + '문항)</button>';
    h += '<button class="bigbtn ghost" type="button" data-qagain="all">전체 ' + QUIZ_N + '문항 다시 풀기</button>' +
      '<button class="bigbtn ghost" type="button" data-qhome="1">퀴즈 홈으로</button></div>';
    return h;
  }

  function startQuiz(mode) {
    var list = mode === 'wrong' ? S.quiz.wrong.slice() : QUIZ.map(function (q) { return q.id; });
    if (!list.length) return;
    quizRun = { mode: mode === 'wrong' ? 'wrong' : 'all', list: list, idx: 0, picked: null, correct: 0, done: false };
    renderQuiz();
    scrollTop();
  }
  function answerQuiz(i) {
    if (!quizRun || quizRun.picked !== null || quizRun.done) return;
    var qid = quizRun.list[quizRun.idx], q = QUIZ_BY[qid];
    if (!q || i < 0 || i >= q.o.length) return;
    quizRun.picked = i;
    var ok = i === q.a;
    if (ok) SFX.quizOk(); else SFX.quizBad();
    if (ok) {
      quizRun.correct++;
      S.quiz.ans[qid] = true;
      var wi = S.quiz.wrong.indexOf(qid);
      if (wi >= 0) {
        S.quiz.wrong.splice(wi, 1);
        if (quizRun.mode === 'wrong') {
          if (S.quiz.wrong.length === 0) queueToastFront('🎉 오답을 모두 바로잡았어요!');
          else queueToastFront('🎉 오답 하나를 바로잡았어요! 남은 오답 ' + S.quiz.wrong.length + '문항');
        }
      }
    } else {
      S.quiz.ans[qid] = false;
      if (S.quiz.wrong.indexOf(qid) < 0) S.quiz.wrong.push(qid);
    }
    saveQuiz();
    evaluateBadges();
    renderQuiz();
  }
  function quizNext() {
    if (!quizRun) return;
    if (quizRun.idx < quizRun.list.length - 1) {
      quizRun.idx++; quizRun.picked = null; renderQuiz(); scrollTop();
    } else {
      quizRun.done = true;
      if (quizRun.mode === 'wrong' && S.quiz.wrong.length === 0) unlock('b_retry');
      renderQuiz(); scrollTop();
    }
  }

  /* ── play (story) ──────────────────────── */
  function openPlay(sid) {
    var sc = CH_BY[sid]; if (!sc) return;
    AUDIO.stop();
    play = { sid: sid, step: 0, picks: [], fb: false, done: false, stars: 0, prevStars: (S.prog[sid] && S.prog[sid].stars) || 0, newBest: false, first: !S.prog[sid] };
    $('play').hidden = false;
    renderPlay();
    var pl = $('play'); pl.scrollTop = 0;
    if (S.sound) AUDIO.play(sid, 0, false);
  }
  function closePlay() {
    AUDIO.stop();
    play = null;
    $('play').hidden = true;
    $('pBody').innerHTML = '';
    renderHub();
  }
  function tierLabel(t) { return t === 2 ? '✨ 용기의 선택' : t === 1 ? '👌 괜찮은 선택' : '⚠️ 아쉬운 선택'; }

  function renderPlay() {
    if (!play) return;
    var sc = CH_BY[play.sid], part = PARTS[sc.part];
    $('pTitle').innerHTML = '<i>' + sc.id + '</i>' + esc(sc.title);
    if (play.done) { $('pBody').innerHTML = resultHTML(); AUDIO.sync(); return; }
    var st = sc.steps[play.step], last = play.step >= sc.steps.length - 1;
    var picked = play.fb ? play.picks[play.step] : null;
    var qkey = sc.id + '_' + (play.step + 1);
    var h = '<div class="stepdots"><div class="dot on"></div><div class="dot' + (play.step >= 1 ? ' on' : '') + '"></div><span>' + (play.step + 1) + ' / ' + sc.steps.length + '단계 · ' + sc.id + '</span></div>' +
      '<div class="scene">' +
      '<div class="sbanner"><img src="img/' + (sc.img || sc.id) + '.jpg" alt="' + esc(SCENE_ALT[sc.id] || '') + '" width="480" height="270" decoding="async"></div>' +
      (AUDIO_TEXT[qkey] === st.quote ? '<div class="sbar"><button class="audiobtn" type="button" data-audio-btn="' + sc.id + '" data-audio-step="' + play.step + '" aria-pressed="false" title="' + esc(st.quote) + '">🔊 명대사 듣기</button></div>' : '') +
      '<div class="stop"><div class="embwrap">' + emblem(sc.seal, sc.part) + '</div>' +
      '<div style="min-width:0"><div class="stag">' + PART_ICON[sc.part] + ' ' + part.name + ' · ' + esc(sc.era) + (sc.tag && sc.tag !== sc.era ? ' · ' + esc(sc.tag) : '') + '</div><h2>' + esc(sc.title) + '</h2><div class="stitle">' + (play.step + 1) + '단계 · ' + esc(st.title) + '</div></div></div>' +
      '<p class="story">' + esc(st.scene) + '</p>' +
      '<div class="scquoteb"><p>“' + esc(st.quote) + '”</p><span>— ' + esc(st.who) + '</span></div>' +
      '<p class="scq">' + esc(st.q) + '</p></div>';
    h += '<div class="choices">';
    var mark = ['가', '나', '다'];
    for (var i = 0; i < st.opts.length; i++) {
      var o = st.opts[i];
      var cls = 'choice', extra = '';
      if (picked !== null) {
        if (i === picked) cls += ' picked';
        else { cls += ' dim'; extra = ' disabled'; }
      }
      h += '<button class="' + cls + '" type="button" data-choice="' + i + '" data-tier="' + o.tier + '"' + extra + (picked === i ? ' aria-pressed="true"' : '') + '><span class="cn">' + mark[i] + '</span><span>' + esc(o.t) + '</span></button>';
    }
    h += '</div>';
    if (picked !== null) {
      var po = st.opts[picked];
      h += '<div class="fbcard" data-tier="' + po.tier + '">' +
        '<span class="fbl">' + tierLabel(po.tier) + '</span>' +
        '<p>' + esc(po.r) + '</p>' +
        '<p class="keyline">💡 만점 포인트: ' + esc(st.key) + '</p>' +
        '<button class="bigbtn acc" type="button" data-playnext="1">' + (last ? '🏁 결과 보기 →' : '다음 장면 →') + '</button>' +
        '</div>';
    }
    $('pBody').innerHTML = h;
    AUDIO.sync();
  }

  function chooseOption(i) {
    if (!play || play.fb || play.done) return;
    var sc = CH_BY[play.sid], st = sc.steps[play.step];
    if (i < 0 || i >= st.opts.length) return;
    play.picks[play.step] = i;
    play.fb = true;
    var ptier = st.opts[i].tier;
    if (ptier === 2) SFX.best(); else if (ptier === 1) SFX.okay(); else SFX.bad();
    renderPlay();
    try {
      var fb = document.querySelector('#pBody .fbcard');
      if (fb && fb.scrollIntoView) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    } catch (e) {}
  }

  function playNext() {
    if (!play || !play.fb) return;
    var sc = CH_BY[play.sid];
    if (play.step < sc.steps.length - 1) {
      play.step++; play.fb = false; renderPlay();
      var pl = $('play'); pl.scrollTop = 0;
      if (S.sound) AUDIO.play(sc.id, play.step, false); else AUDIO.stop();
    } else {
      finishScenario();
    }
  }

  function finishScenario() {
    AUDIO.stop();
    var sc = CH_BY[play.sid];
    var tiers = sc.steps.map(function (st, i) { return st.opts[play.picks[i]].tier; });
    var sum = tiers.reduce(function (a, b) { return a + b; }, 0);
    var stars = sum >= 4 ? 3 : sum >= 2 ? 2 : 1;
    var prev = S.prog[sc.id] || { stars: 0 };
    var prevStars = prev.stars || 0;
    play.stars = stars; play.sum = sum; play.done = true;
    play.newBest = stars > prevStars;
    S.prog[sc.id] = { stars: Math.max(prevStars, stars), picks: play.picks.slice(), tiers: tiers, tries: (prev.tries || 0) + 1 };
    jset(K.prog, S.prog);

    var ids = doneIds();
    var allDone = ids.length >= CH.length;
    var starTotal = totalStars();
    if (allDone && !S.certDate) { S.certDate = todayStr(); jset(K.certDate, S.certDate); queueToast('🎉 전 ' + CH.length + '편을 모두 완주! 수료증이 열렸어요'); }
    if (allDone && starTotal >= MAXS) queueToast('🏆 ' + MAXS + '/' + MAXS + ' 만점! 아이의 마음을 읽는 어른이 되셨어요');
    evaluateBadges();
    renderHub();
    renderPlay();
    SFX.result(stars);
    var pl = $('play'); pl.scrollTop = 0;
  }

  function resultHTML() {
    var sc = CH_BY[play.sid], part = PARTS[sc.part];
    var picks = play.picks, stars = play.stars;
    var sum = {}, maxd = {};
    STAT_KEYS.forEach(function (k) { sum[k] = 0; maxd[k] = 0; });
    sc.steps.forEach(function (st, i) {
      var o = st.opts[picks[i]];
      STAT_KEYS.forEach(function (k) {
        sum[k] += (o.d && o.d[k]) || 0;
        var m = 0; st.opts.forEach(function (x) { if (x.d && x.d[k] > m) m = x.d[k]; });
        maxd[k] += m;
      });
    });
    var h = '<div class="rcard">' +
      '<div class="rtop">' +
      '<span class="rtag">' + PART_ICON[sc.part] + ' ' + part.name + (sc.tag ? ' · ' + esc(sc.tag) : '') + ' · 편 완료</span>' +
      '<div class="rtitle"><div class="embwrap" style="flex:0 0 52px;width:52px;height:52px">' + emblem(sc.seal, sc.part) + '</div><h2>' + esc(sc.title) + '<small>' + hjHtml(sc.hanja) + ' · ' + hjHtml(sc.sub) + '</small></h2></div>' +
      '<div class="resstars pop" aria-label="별 ' + stars + '개">';
    for (var i = 1; i <= 3; i++) h += '<span class="' + (i <= stars ? 'on' : 'off') + '">★</span>';
    h += '</div>';
    var note;
    if (stars === 3) note = !play.prevStars ? '3★ 만점! 지능의 지혜를 그대로 골랐어요.' : (play.newBest ? '최고 별점을 3★로 올렸어요!' : '3★ 만점 유지! 지능의 지혜를 그대로 골랐어요.');
    else if (!play.prevStars) note = '첫 도전 결과예요';
    else if (play.newBest) note = '최고 기록 갱신! ★' + stars + ' 달성';
    else note = '최고 기록 ★' + play.prevStars + (stars < play.prevStars ? ' · 이번엔 ★' + stars : '');
    h += '<div class="resnote">' + note + '</div>' +
      '<div class="resrow">';
    STAT_KEYS.forEach(function (k) {
      var v = sum[k], mx = Math.max(1, maxd[k]);
      var pct = Math.min(100, Math.round((v / mx) * 100));
      h += '<div class="resstat"><em>' + STATS[k] + '</em><b>' + v + '</b><i><u style="width:' + pct + '%"></u></i></div>';
    });
    h += '</div></div>';

    var akey = sc.id + '_1';
    h += '<div class="rbar"><button class="audiobtn" type="button" data-audio-btn="' + sc.id + '" data-audio-step="0" aria-pressed="false" title="' + esc(AUDIO_TEXT[akey] || '') + '">🔊 명대사 듣기</button><p class="audcap">“' + esc(AUDIO_TEXT[akey]) + '”</p></div>';
    h += '<div class="rblock actual"><div class="rh">📜 비네가 전하는 실제 이야기</div><p class="rquote' + (hasHanja(sc.actual) ? ' hjp' : '') + '">' + hjHtml(sc.actual) + '</p></div>';
    h += '<div class="rblock lesson"><div class="rh">🖋️ 지능이 남긴 한 줄</div><p>“' + hjHtml(sc.lesson) + '”</p></div>';
    h += '<div class="rblock apply"><div class="rh">🌿 오늘의 삶에 적용</div><p>' + hjHtml(sc.apply) + '</p></div>';

    var misses = [];
    sc.steps.forEach(function (st, idx) {
      var o = st.opts[picks[idx]];
      if (o.tier !== 2) {
        var best = null;
        st.opts.forEach(function (x) { if (x.tier === 2) best = x; });
        misses.push({ idx: idx, st: st, picked: o, best: best });
      }
    });
    if (!misses.length) {
      h += '<div class="rblock perfect"><div class="rh">✨ 3★ 만점 조건 달성!</div><p class="perfectline">두 단계 모두 가장 지혜로운 선택을 했어요. 지능의 지혜를 삶의 길로 삼았습니다.</p></div>';
    } else {
      h += '<div class="rblock miss"><div class="rh">⭐ 3★ 만점까지 아쉬운 점</div><ul class="misslist">';
      misses.forEach(function (m) {
        h += '<li><b>' + (m.idx + 1) + '단계 · ' + esc(m.st.title) + '</b>고른 선택: <em>' + hjHtml(m.picked.t) + '</em><br>만점 선택: <em>' + hjHtml(m.best.t) + '</em><br>💡 ' + hjHtml(m.st.key) + '</li>';
      });
      h += '</ul></div>';
    }

    h += '<div class="ract">';
    h += '<button class="bigbtn gold" type="button" data-gocard="' + sc.card + '">📚 관련 편 카드 보기</button>';
    if (doneIds().length >= CH.length) h += '<button class="bigbtn acc" type="button" data-opencert="1">🏆 완주 수료증 보기</button>';
    h += '<button class="bigbtn ghost" type="button" data-replay="' + sc.id + '">↻ 이 편 다시 도전</button>' +
      '<button class="bigbtn ghost" type="button" data-back="1">← 편 목록으로</button></div></div>';
    return h;
  }

  /* ── certificate ─────────────────────────── */
  function renderCert() {
    var ids = doneIds(), stars = totalStars(), qs = quizStats();
    var name = S.certName || DEFAULT_NAME;
    $('certWho').textContent = name;
    var inp = $('certName');
    if (inp.value !== (S.certName || '')) inp.value = S.certName || '';
    inp.placeholder = DEFAULT_NAME;
    $('certDate').textContent = S.certDate || todayStr();
    $('certSentence').textContent = stars >= MAXS
      ? '《지능의 발달》 ' + CH.length + '편을 모두 3★ 만점(' + MAXS + '★)으로 아이의 마음을 읽는 길을 걸었기에 이 수료증을 드립니다.'
      : '《지능의 발달》 ' + CH.length + '편을 모두 완주하여 아이의 발달을 헤아리고 배움을 돕는 길을 익혔기에 이 수료증을 드립니다.';
    $('certStats').innerHTML =
      '<div><b>' + ids.length + '/' + CH.length + '</b><span>편</span></div>' +
      '<div><b>' + stars + '/' + MAXS + '</b><span>별</span></div>' +
      '<div><b>' + readCount() + '/' + CARD_N + '</b><span>백과</span></div>' +
      '<div><b>' + qs.correct + '/' + QUIZ_N + '</b><span>퀴즈</span></div>';
    $('certNote').textContent = stars >= MAXS
      ? '✨ ' + MAXS + '/' + MAXS + ' 만점 달성 — 아이의 마음을 읽는 어른입니다!'
      : '별 ' + stars + ' / ' + MAXS + ' — 완료한 편을 “다시 도전”해 3★을 모으면 ' + MAXS + '★ 만점!';
  }
  function openCert() {
    if (doneIds().length < CH.length) return;
    if (!S.certDate) { S.certDate = todayStr(); jset(K.certDate, S.certDate); }
    renderCert();
    showModal('certOv');
    if (totalStars() >= MAXS) { SFX.cert(); startConfetti(); }
  }
  function closeCert() {
    hideModal('certOv');
    stopConfetti();
  }

  var confettiOn = false;
  function stopConfetti() {
    var cv = $('certFx'); if (!cv) return;
    if (cv._raf) { cancelAnimationFrame(cv._raf); cv._raf = 0; }
    try { var c = cv.getContext('2d'); if (c) c.clearRect(0, 0, cv.width, cv.height); } catch (e) {}
    confettiOn = false;
  }
  function startConfetti() {
    var cv = $('certFx'); if (!cv) return;
    try { if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
    var ctx = null; try { ctx = cv.getContext('2d'); } catch (e) {}
    if (!ctx) return;
    if (cv._raf) cancelAnimationFrame(cv._raf);
    var w = cv.width = window.innerWidth || 360, h = cv.height = window.innerHeight || 640;
    var colors = ['#F0C24E', '#E7BE55', '#FFF0B8', '#D9A441', '#B8860B', '#FFE9A8'];
    var parts = [];
    for (var i = 0; i < 110; i++) {
      parts.push({
        x: Math.random() * w, y: -20 - Math.random() * h * 0.7,
        vx: (Math.random() - 0.5) * 1.8, vy: 1.5 + Math.random() * 2.8,
        r: 3 + Math.random() * 4.5, a: Math.random() * Math.PI, va: (Math.random() - 0.5) * 0.22,
        c: colors[i % colors.length], sq: Math.random() < 0.55
      });
    }
    var t0 = Date.now(), dur = 5200;
    confettiOn = true;
    function frame() {
      if (!confettiOn) return;
      var el = Date.now() - t0;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.02; p.a += p.va;
        if (p.y > h + 20 && el < dur) { p.y = -20; p.x = Math.random() * w; }
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.a);
        ctx.globalAlpha = el < dur ? Math.max(0, 1 - (el / dur) * 0.5) : Math.max(0, 1 - (el - dur) / 600);
        ctx.fillStyle = p.c;
        if (p.sq) ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
        else { ctx.beginPath(); ctx.arc(0, 0, p.r / 1.7, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      }
      if (el < dur + 650) cv._raf = requestAnimationFrame(frame);
      else { ctx.clearRect(0, 0, w, h); cv._raf = 0; }
    }
    cv._raf = requestAnimationFrame(frame);
  }

  /* ── modals ──────────────────────────────── */
  function showModal(id) { var el = $(id); if (el) el.hidden = false; }
  function hideModal(id) { var el = $(id); if (el) el.hidden = true; }

  function resetResetModal() { hide($('resetStep2'), true); hide($('resetStep1'), false); }
  function openReset() { resetResetModal(); showModal('resetOv'); }
  function closeReset() { hideModal('resetOv'); resetResetModal(); }
  function doReset() {
    AUDIO.stop();
    [K.prog, K.read, K.quiz, K.quizWrong, K.badges, K.certName, K.certDate].forEach(lsDel);
    S.prog = {}; S.read = {}; S.quiz = { ans: {}, wrong: [] }; S.badges = {}; S.certName = ''; S.certDate = '';
    play = null; quizRun = null;
    $('play').hidden = true; $('quizPlay').innerHTML = '';
    closeReset();
    renderHub(); renderSci(); renderQuiz(); renderBadges();
    queueToast('모든 기록을 0으로 초기화했어요');
  }

  /* ── tabs ────────────────────────────────── */
  function scrollTop() { try { window.scrollTo(0, 0); } catch (e) {} }
  function setTab(tab) {
    ui.tab = tab;
    ['hub', 'sci', 'quiz'].forEach(function (t) { hide($('view-' + t), t !== tab); });
    var btns = document.querySelectorAll('.tabbar button');
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle('on', btns[i].getAttribute('data-tab') === tab);
    if (tab === 'hub') renderHub();
    else if (tab === 'sci') renderSci();
    else renderQuiz();
    scrollTop();
  }

  /* ── events ──────────────────────────────── */
  function bind() {
    $('btnToc').addEventListener('click', openToc);
    $('tocClose').addEventListener('click', function () { hideModal('tocOv'); });
    $('tocOv').addEventListener('click', function (e) { if (e.target === $('tocOv')) hideModal('tocOv'); });

    $('btnHelp').addEventListener('click', function () { showModal('helpOv'); });
    $('helpClose').addEventListener('click', function () { hideModal('helpOv'); });
    $('helpOv').addEventListener('click', function (e) { if (e.target === $('helpOv')) hideModal('helpOv'); });

    $('btnCert').addEventListener('click', openCert);
    $('certClose').addEventListener('click', closeCert);
    $('certOv').addEventListener('click', function (e) { if (e.target === $('certOv')) closeCert(); });
    $('certName').addEventListener('input', function () {
      var v = $('certName').value.slice(0, 20);
      $('certWho').textContent = v || DEFAULT_NAME;
    });
    $('certName').addEventListener('change', function () {
      S.certName = $('certName').value.slice(0, 20);
      jset(K.certName, S.certName);
      $('certWho').textContent = S.certName || DEFAULT_NAME;
    });
    $('certName').addEventListener('blur', function () {
      S.certName = $('certName').value.slice(0, 20);
      jset(K.certName, S.certName);
    });

    $('btnReset').addEventListener('click', openReset);
    $('resetCancel').addEventListener('click', closeReset);
    $('resetNo').addEventListener('click', closeReset);
    $('resetNext').addEventListener('click', function () { hide($('resetStep1'), true); hide($('resetStep2'), false); });
    $('resetYes').addEventListener('click', doReset);
    $('resetOv').addEventListener('click', function (e) { if (e.target === $('resetOv')) closeReset(); });

    $('pBack').addEventListener('click', function () { closePlay(); });
    $('frClose').addEventListener('click', closeFullRead);
    $('frTop').addEventListener('click', function () { var sc = $('fullread'); if (sc) sc.scrollTop = 0; syncFrChips(); });
    $('fullread').addEventListener('scroll', onFullScroll, { passive: true });

    $('btnQuizStart').addEventListener('click', function () { startQuiz('all'); });
    $('btnQuizWrong').addEventListener('click', function () { startQuiz('wrong'); });

    var tabs = document.querySelectorAll('.tabbar button');
    for (var i = 0; i < tabs.length; i++) {
      (function (b) { b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); }); })(tabs[i]);
    }

    document.addEventListener('click', onDelegated);
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!$('certOv').hidden) { closeCert(); return; }
      if (!$('tocOv').hidden) { hideModal('tocOv'); return; }
      if (!$('helpOv').hidden) { hideModal('helpOv'); return; }
      if (!$('fullread').hidden) { closeFullRead(); return; }
      if (!$('resetOv').hidden) { closeReset(); return; }
      if (play && !$('play').hidden) closePlay();
    });
  }

  function onDelegated(e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-tab],[data-part],[data-chapmode],[data-open],[data-filter],[data-card-toggle],[data-opensc],[data-gocard],[data-replay],[data-back],[data-playnext],[data-choice],[data-ans],[data-qnext],[data-qagain],[data-qhome],[data-opencert],[data-sound-toggle],[data-audio-btn],[data-openfr],[data-frjump]') : null;
    if (!t) return;
    if (t.hasAttribute('data-openfr')) { hideModal('tocOv'); openFullRead(); return; }
    if (t.hasAttribute('data-frjump')) { frJump(t.getAttribute('data-frjump')); return; }
    if (t.hasAttribute('data-sound-toggle')) { toggleSound(); return; }
    if (t.hasAttribute('data-audio-btn')) {
      var asid = t.getAttribute('data-audio-btn');
      var astep = parseInt(t.getAttribute('data-audio-step') || '0', 10);
      AUDIO.toggle(asid, astep);
      return;
    }
    if (t.hasAttribute('data-part')) { ui.part = t.getAttribute('data-part'); renderHub(); return; }
    if (t.hasAttribute('data-chapmode')) { ui.chapMode = t.getAttribute('data-chapmode'); renderHub(); return; }
    if (t.hasAttribute('data-open')) { openPlay(t.getAttribute('data-open')); return; }
    if (t.hasAttribute('data-choice')) { chooseOption(parseInt(t.getAttribute('data-choice'), 10)); return; }
    if (t.hasAttribute('data-playnext')) { playNext(); return; }
    if (t.hasAttribute('data-gocard')) { goCard(t.getAttribute('data-gocard')); return; }
    if (t.hasAttribute('data-replay')) { openPlay(t.getAttribute('data-replay')); return; }
    if (t.hasAttribute('data-back')) { closePlay(); setTab('hub'); return; }
    if (t.hasAttribute('data-opencert')) { openCert(); return; }
    if (t.hasAttribute('data-filter')) { ui.filter = t.getAttribute('data-filter'); renderSci(); return; }
    if (t.hasAttribute('data-card-toggle')) { toggleCard(t.getAttribute('data-card-toggle')); return; }
    if (t.hasAttribute('data-opensc')) {
      var sid = t.getAttribute('data-opensc');
      hideModal('tocOv');
      closeFullRead();
      setTab('hub');
      if (CH_BY[sid]) ui.part = CH_BY[sid].part;
      renderHub();
      openPlay(sid);
      return;
    }
    if (t.hasAttribute('data-ans')) { answerQuiz(parseInt(t.getAttribute('data-ans'), 10)); return; }
    if (t.hasAttribute('data-qnext')) { quizNext(); return; }
    if (t.hasAttribute('data-qagain')) { startQuiz(t.getAttribute('data-qagain')); return; }
    if (t.hasAttribute('data-qhome')) { quizRun = null; renderQuiz(); scrollTop(); return; }
  }

  /* ── init ────────────────────────────────── */
  function init() {
    loadState();
    bind();
    renderHub();
    renderSci();
    renderToc();
    renderQuiz();
    renderBadges();
    setTab('hub');
    refreshSoundUI();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
