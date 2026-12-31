/* 서양 고전 · 철학 서재 · 16권 책장 — app.js (100% 오프라인, 외부 요청 없음) */
(function () {
  'use strict';

  var CB = window.CB3 || { BOOKS: [], SHELVES: [], CATS: [], QUOTES: [], TOTAL_STARS: 0 };
  var BOOKS = CB.BOOKS || [];
  var QUOTES = CB.QUOTES || [];
  var CATS = CB.CATS || [];
  var CAT_KEYS = {};
  CATS.forEach(function (c) { CAT_KEYS[c.key] = true; });

  var bySlug = {};
  BOOKS.forEach(function (b) { bySlug[b.slug] = b; });

  function $(id) { return document.getElementById(id); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- localStorage: cb3.* (책 한 권마다 키 하나씩 · 1관 cb.*·2관 cb2.*와 분리) ---------- */
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function lsDel(k) { try { window.localStorage.removeItem(k); } catch (e) {} }

  var VALID_ST = { todo: 1, reading: 1, done: 1 };
  var ST_TEXT = { todo: '읽기 전', reading: '읽는 중', done: '완독' };
  var MEMO_MAX = 200;

  var state = {
    view: 'shelf',
    filter: 'all',
    q: '',
    qi: 0,
    status: {},
    fav: {},
    memo: {},
    current: null
  };

  BOOKS.forEach(function (b) {
    var st = lsGet('cb3.status.' + b.slug);
    state.status[b.slug] = VALID_ST[st] ? st : 'todo';
    state.fav[b.slug] = lsGet('cb3.fav.' + b.slug) === '1';
    state.memo[b.slug] = lsGet('cb3.memo.' + b.slug) || '';
  });

  try {
    var sv = window.sessionStorage.getItem('cb3.view');
    if (sv === 'shelf' || sv === 'list') state.view = sv;
  } catch (e) {}

  // 오늘 날짜(한국 시간 기준)로 시작하는 오늘의 한 문장 — 148개 중 하루에 하나씩 새로 연다
  var KST_OFFSET = 9 * 3600000;
  state.qi = Math.floor((Date.now() + KST_OFFSET) / 86400000) % (QUOTES.length || 1);

  // 책마다 명구 8~10개 — 검색이 어느 명구로도 찾을 수 있게 전부 색인에 넣는다
  var quotesBySlug = {};
  QUOTES.forEach(function (q) {
    (quotesBySlug[q.slug] = quotesBySlug[q.slug] || []).push(q);
  });
  BOOKS.forEach(function (b) {
    var qs = quotesBySlug[b.slug] || [];
    var qbits = [];
    qs.forEach(function (q) { qbits.push(q.text, q.hanja, q.src); });
    b._hay = [
      b.title, b.spine, b.hanja, b.hanjaRead, b.author, b.era, b.scope,
      b.desc, b.core, b.coreSrc, b.catLabel
    ].concat(qbits).join(' ').toLowerCase();
  });

  var els = {
    progText: $('progText'),
    progTrack: $('progTrack'),
    progFill: $('progFill'),
    quoteCount: $('quoteCount'),
    quoteHanja: $('quoteHanja'),
    quoteText: $('quoteText'),
    quoteSrc: $('quoteSrc'),
    btnQuoteNext: $('btnQuoteNext'),
    btnQuoteRandom: $('btnQuoteRandom'),
    btnQuoteBook: $('btnQuoteBook'),
    viewSeg: $('viewSeg'),
    searchInput: $('searchInput'),
    searchClear: $('searchClear'),
    filterPills: $('filterPills'),
    resultNote: $('resultNote'),
    shelfView: $('shelfView'),
    listView: $('listView'),
    emptyBox: $('emptyBox'),
    toast: $('toast')
  };

  /* ---------- 책 한 권의 표시(책등 · 카드) 동기화 ---------- */
  function shortSub(b) {
    var i = b.title.indexOf(' · ');
    return i >= 0 ? b.title.slice(i + 3) : b.title;
  }

  function spineLabel(b) {
    var bits = [];
    var st = state.status[b.slug];
    if (st === 'reading') bits.push('읽는 중');
    if (st === 'done') bits.push('완독');
    if (state.fav[b.slug]) bits.push('즐겨찾기');
    return b.spine + ' · ' + shortSub(b) + (bits.length ? ' (' + bits.join(', ') + ')' : '') + ' — 책 정보 열기';
  }

  function syncBook(slug) {
    var b = bySlug[slug];
    if (!b) return;
    var st = state.status[slug];
    var fav = !!state.fav[slug];

    var spine = document.querySelector('.spine[data-book="' + slug + '"]');
    if (spine) {
      spine.setAttribute('data-status', st);
      spine.setAttribute('data-fav', fav ? '1' : '0');
      spine.setAttribute('aria-label', spineLabel(b));
    }

    var card = document.querySelector('.book-card[data-book="' + slug + '"]');
    if (card) {
      var tag = card.querySelector('[data-status-tag]');
      if (st === 'todo') {
        tag.hidden = true;
        tag.textContent = '';
        tag.removeAttribute('data-st');
      } else {
        tag.hidden = false;
        tag.setAttribute('data-st', st);
        tag.textContent = st === 'reading' ? '📕 읽는 중' : '✅ 완독';
      }
      var favTag = card.querySelector('[data-fav-tag]');
      if (favTag) favTag.hidden = !fav;
      var tags = card.querySelector('.bc-tags');
      if (tags) tags.hidden = (st === 'todo' && !fav);
    }
  }

  /* ---------- 독서 현황 ---------- */
  function renderProgress() {
    var done = 0, reading = 0, fav = 0;
    BOOKS.forEach(function (b) {
      if (state.status[b.slug] === 'done') done++;
      else if (state.status[b.slug] === 'reading') reading++;
      if (state.fav[b.slug]) fav++;
    });
    els.progText.textContent = '총 ' + BOOKS.length + '권 · 완독 ' + done + '권 · 읽는 중 ' + reading + '권 · 즐겨찾기 ' + fav + '권';
    els.progTrack.setAttribute('aria-valuenow', String(done));
    els.progTrack.setAttribute('aria-valuetext', BOOKS.length + '권 중 ' + done + '권 완독');
    els.progFill.style.width = (BOOKS.length ? (done / BOOKS.length) * 100 : 0) + '%';
  }

  /* ---------- 오늘의 한 문장 ---------- */
  function renderQuote() {
    if (!QUOTES.length) return;
    var idx = state.qi % QUOTES.length;
    var q = QUOTES[idx];
    var b = bySlug[q.slug];
    els.quoteCount.textContent = (idx + 1) + ' / ' + QUOTES.length;
    els.quoteHanja.textContent = q.hanja;
    els.quoteText.textContent = '“' + q.text + '”';
    els.quoteSrc.textContent = '— ' + q.src;
    if (b) {
      els.btnQuoteBook.setAttribute('aria-label', b.spine + ' — 이 문장이 나온 책 정보 보기');
    }
  }

  /* ---------- 보기 전환 ---------- */
  function setView(v, persist) {
    state.view = v === 'list' ? 'list' : 'shelf';
    els.shelfView.hidden = state.view !== 'shelf';
    els.listView.hidden = state.view !== 'list';
    qsa('button[data-view]', els.viewSeg).forEach(function (btn) {
      var on = btn.getAttribute('data-view') === state.view;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (persist) {
      try { window.sessionStorage.setItem('cb3.view', state.view); } catch (e) {}
    }
  }

  /* ---------- 검색 · 필터 ---------- */
  function matchesFilter(b) {
    var f = state.filter;
    if (CAT_KEYS[f]) return b.cat === f;
    if (f === 'reading') return state.status[b.slug] === 'reading';
    if (f === 'fav') return !!state.fav[b.slug];
    if (f === 'done') return state.status[b.slug] === 'done';
    return true;
  }

  function applyFilters() {
    var q = state.q.trim().toLowerCase();
    var shown = 0;

    BOOKS.forEach(function (b) {
      var vis = matchesFilter(b) && (!q || b._hay.indexOf(q) >= 0);
      if (vis) shown++;
      var spine = document.querySelector('.spine[data-book="' + b.slug + '"]');
      if (spine) spine.hidden = !vis;
      var card = document.querySelector('.book-card[data-book="' + b.slug + '"]');
      if (card) card.hidden = !vis;
    });

    qsa('.tier', els.shelfView).forEach(function (tier) {
      var any = qsa('.spine', tier).some(function (s) { return !s.hidden; });
      tier.hidden = !any;
    });

    var filtered = state.filter !== 'all' || q.length > 0;
    if (filtered) {
      els.resultNote.hidden = false;
      els.resultNote.textContent = (q ? '검색 결과 ' : '조건에 맞는 책 ') + shown + '권';
    } else {
      els.resultNote.hidden = true;
      els.resultNote.textContent = '';
    }

    var empty = shown === 0;
    els.emptyBox.hidden = !empty;
    if (empty) {
      els.shelfView.hidden = true;
      els.listView.hidden = true;
    } else {
      setView(state.view, false);
    }
    els.searchClear.hidden = !(els.searchInput.value || '').length;
  }

  function resetFilters() {
    state.filter = 'all';
    state.q = '';
    els.searchInput.value = '';
    qsa('button[data-filter]', els.filterPills).forEach(function (b) {
      var on = b.getAttribute('data-filter') === 'all';
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    applyFilters();
  }

  /* ---------- 토스트 ---------- */
  var toastTimer = null;
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.hidden = true; }, 2200);
  }

  /* ---------- 모달 ---------- */
  var openModal = null;
  var lastFocus = null;

  function showModal(id) {
    var m = $(id);
    if (!m) return;
    if (openModal && openModal !== m) openModal.hidden = true;
    lastFocus = document.activeElement;
    m.hidden = false;
    document.body.classList.add('no-scroll');
    openModal = m;
  }

  function closeModal() {
    if (!openModal) return;
    openModal.hidden = true;
    openModal = null;
    document.body.classList.remove('no-scroll');
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) { try { lastFocus.focus(); } catch (e2) {} }
    }
    lastFocus = null;
  }

  /* ---------- 책 정보 모달 ---------- */
  function syncTracker(slug) {
    var st = state.status[slug];
    qsa('#bmStatus button').forEach(function (btn) {
      var on = btn.getAttribute('data-status') === st;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var fav = !!state.fav[slug];
    var fb = $('bmFav');
    fb.setAttribute('aria-pressed', fav ? 'true' : 'false');
    fb.textContent = fav ? '★ 즐겨찾기됨 ✓' : '★ 즐겨찾기';
    var memo = state.memo[slug] || '';
    var ta = $('bmMemo');
    if (ta.value !== memo) ta.value = memo;
    $('bmMemoCount').textContent = memo.length + ' / ' + MEMO_MAX;
    $('bmSaved').textContent = '';
  }

  function openBook(slug) {
    var b = bySlug[slug];
    if (!b) return;
    state.current = slug;

    $('bmCover').className = 'bm-cover cov-' + slug;
    $('bmEmoji').textContent = b.emoji;
    $('bmHanja').textContent = b.hanja;
    $('bmCat').textContent = b.catLabel + ' · 제' + b.shelf + '단';
    $('bmTitle').textContent = b.title;
    $('bmHanjaRead').textContent = b.hanja + ' · ' + b.hanjaRead;
    $('bmMeta').textContent = b.author + ' · ' + b.era + ' · ' + b.scope;
    $('bmQuote').textContent = '“' + b.core + '”';
    $('bmQuoteSrc').textContent = '— ' + b.coreSrc;
    $('bmDesc').textContent = b.desc;

    qsa('.open-slot').forEach(function (s) {
      s.hidden = s.getAttribute('data-book') !== slug;
    });
    $('linkBox').hidden = true;
    $('linkLabel').textContent = '이 책의 웹 주소 · 길게 눌러 복사하세요';
    $('linkNote').textContent = '3관 서양 고전 · 철학 서재 폴더 안에서 이 책이 놓인 상대 주소예요. 웹(GitHub Pages·Netlify·Vercel)에 올렸다면 3관 책장 주소 뒤에 이 경로를 붙여 바로 열 수 있고, 내 컴퓨터에서는 책장의 📖 이 책 펼치기 버튼을 누르면 바로 열려요.';
    $('linkText').textContent = b.share || '';

    syncTracker(slug);
    showModal('bookModal');
    var scroller = document.querySelector('#bookModal .bm-scroll');
    if (scroller) scroller.scrollTop = 0;
    try { $('bmClose').focus({ preventScroll: true }); } catch (e) {}
  }

  /* ---------- 주소 보기 (앱 WebView에서는 자동 복사가 막혀 있어 길게 눌러 복사할 수 있는 글자로 보여 준다) ---------- */
  function showLinkBox(text) {
    var box = $('linkBox');
    var lt = $('linkText');
    lt.textContent = text;
    box.hidden = false;
    try {
      var range = document.createRange();
      range.selectNodeContents(lt);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) {}
  }

  /* ---------- 이벤트: 책장 · 목록 ---------- */
  els.shelfView.addEventListener('click', function (e) {
    var sp = e.target && e.target.closest ? e.target.closest('.spine') : null;
    if (sp) openBook(sp.getAttribute('data-book'));
  });

  els.listView.addEventListener('click', function (e) {
    if (!e.target || !e.target.closest) return;
    if (e.target.closest('a')) return; // 책 페이지로 가는 로컬 링크(books/<slug>/index.html)는 브라우저가 직접 처리
    var d = e.target.closest('[data-act="detail"]');
    if (d) {
      openBook(d.getAttribute('data-book'));
      return;
    }
    var card = e.target.closest('.book-card');
    if (card) openBook(card.getAttribute('data-book'));
  });

  /* ---------- 이벤트: 보기 전환 · 검색 · 필터 ---------- */
  els.viewSeg.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('button[data-view]') : null;
    if (!btn) return;
    setView(btn.getAttribute('data-view'), true);
    applyFilters();
  });

  els.filterPills.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('button[data-filter]') : null;
    if (!btn) return;
    state.filter = btn.getAttribute('data-filter');
    qsa('button[data-filter]', els.filterPills).forEach(function (b) {
      var on = b === btn;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    applyFilters();
  });

  function onSearch() {
    state.q = els.searchInput.value || '';
    applyFilters();
  }
  els.searchInput.addEventListener('input', onSearch);
  els.searchInput.addEventListener('search', onSearch);
  els.searchClear.addEventListener('click', function () {
    els.searchInput.value = '';
    state.q = '';
    applyFilters();
    try { els.searchInput.focus(); } catch (e) {}
  });

  $('btnClearFilter').addEventListener('click', resetFilters);

  /* ---------- 이벤트: 오늘의 한 문장 ---------- */
  els.btnQuoteNext.addEventListener('click', function () {
    if (!QUOTES.length) return;
    state.qi = (state.qi + 1) % QUOTES.length;
    renderQuote();
  });
  els.btnQuoteRandom.addEventListener('click', function () {
    if (!QUOTES.length) return;
    var cur = ((state.qi % QUOTES.length) + QUOTES.length) % QUOTES.length;
    var next = cur;
    if (QUOTES.length > 1) {
      // 지금 보이는 문장을 제외하고 무작위로 하나 고른다 (0 ~ n-2 중 하나를 뽑아 cur 이상이면 +1)
      var r = Math.floor(Math.random() * (QUOTES.length - 1));
      next = r >= cur ? r + 1 : r;
    }
    state.qi = next;
    renderQuote();
    toast('🎲 ' + (next + 1) + '번째 문장을 펼쳤어요.');
  });
  els.btnQuoteBook.addEventListener('click', function () {
    if (!QUOTES.length) return;
    var idx = ((state.qi % QUOTES.length) + QUOTES.length) % QUOTES.length;
    var q = QUOTES[idx];
    openBook(q.slug);
  });

  /* ---------- 이벤트: 책 정보 모달 내부 ---------- */
  $('bmClose').addEventListener('click', closeModal);

  qsa('#bmStatus button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var slug = state.current;
      if (!slug) return;
      var st = btn.getAttribute('data-status');
      if (!VALID_ST[st]) return;
      state.status[slug] = st;
      lsSet('cb3.status.' + slug, st);
      syncTracker(slug);
      syncBook(slug);
      renderProgress();
      applyFilters();
      if (st === 'done') toast('✅ 완독 — 책등에 完 도장을 찍었어요!');
      else if (st === 'reading') toast('📕 읽는 중 — 책등에 빨간 책갈피를 꽂았어요!');
      else toast('읽기 전으로 되돌렸어요.');
    });
  });

  $('bmFav').addEventListener('click', function () {
    var slug = state.current;
    if (!slug) return;
    var next = !state.fav[slug];
    state.fav[slug] = next;
    if (next) lsSet('cb3.fav.' + slug, '1');
    else lsDel('cb3.fav.' + slug);
    syncTracker(slug);
    syncBook(slug);
    renderProgress();
    applyFilters();
    toast(next ? '★ 즐겨찾기에 담았어요.' : '즐겨찾기에서 뺐어요.');
  });

  $('bmMemo').addEventListener('input', function () {
    var slug = state.current;
    if (!slug) return;
    var v = $('bmMemo').value;
    if (v.length > MEMO_MAX) {
      v = v.slice(0, MEMO_MAX);
      $('bmMemo').value = v;
    }
    state.memo[slug] = v;
    if (v) lsSet('cb3.memo.' + slug, v);
    else lsDel('cb3.memo.' + slug);
    $('bmMemoCount').textContent = v.length + ' / ' + MEMO_MAX;
    $('bmSaved').textContent = v ? '저장됨 ✓' : '';
  });

  qsa('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      showLinkBox(btn.getAttribute('data-copy') || '');
      toast('🔗 아래 주소를 길게 눌러 복사해요.');
    });
  });

  /* ---------- 사용설명서 · 초기화 ---------- */
  $('btnHelp').addEventListener('click', function () { showModal('helpOv'); });
  $('helpClose').addEventListener('click', closeModal);
  $('helpClose2').addEventListener('click', closeModal);

  $('btnReset').addEventListener('click', function () { showModal('resetOv'); });
  $('resetNo').addEventListener('click', closeModal);
  $('resetYes').addEventListener('click', function () {
    BOOKS.forEach(function (b) {
      lsDel('cb3.status.' + b.slug);
      lsDel('cb3.fav.' + b.slug);
      lsDel('cb3.memo.' + b.slug);
      state.status[b.slug] = 'todo';
      state.fav[b.slug] = false;
      state.memo[b.slug] = '';
      syncBook(b.slug);
    });
    if (state.current) syncTracker(state.current);
    renderProgress();
    resetFilters();
    closeModal();
    toast('모든 독서 기록을 지웠어요.');
  });

  qsa('.modal-back').forEach(function (back) {
    back.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Escape' || e.key === 'Esc') && openModal) closeModal();
  });

  /* ---------- 시작 ---------- */
  renderQuote();
  renderProgress();
  BOOKS.forEach(function (b) { syncBook(b.slug); });
  applyFilters();
})();
