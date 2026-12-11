/* ==========================================================================
   منصة تكنولوجيا المعلومات — تطبيق الواجهة
   خفيف: بدون مكتبات خارجية، بدون blur، وحركة بسيطة تحترم تقليل الحركة
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- تخزين ---------- */
  var LS = {
    prog: 'it_progress',
    last: 'it_last',
    theme: 'it_theme',
    fs: 'it_fs',
    lang: 'it_lang',
    motion: 'it_motion',
    best: 'it_best',
    examBest: 'it_exam_best'
  };
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  var LESSONS = window.IT_LESSONS || [];
  var BANK = window.IT_BANK || [];
  var EXAMS = window.IT_EXAMS || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- النطق ---------- */
  window.speakText = function (text) {
    if (!('speechSynthesis' in window)) { return; }
    if (window.speechSynthesis.speaking) window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = 0.92;
    var voices = window.speechSynthesis.getVoices() || [];
    var en = voices.filter(function (v) { return v.lang && v.lang.indexOf('en') === 0; })[0];
    if (en) u.voice = en;
    window.speechSynthesis.speak(u);
  };
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = function () { window.speechSynthesis.getVoices(); };
  }

  /* ---------- الأيقونات ---------- */
  var ICONS = {
    home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    calc: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8"/><path d="M8 11h.01"/><path d="M12 11h.01"/><path d="M16 11h.01"/><path d="M8 15h.01"/><path d="M12 15h.01"/><path d="M16 15h.01"/>',
    list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    exam: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>',
    glossary: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    play: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    lang: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m6.08 9.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"/><path d="m6.08 14.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    chip: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v2"/><path d="M15 2v2"/><path d="M9 20v2"/><path d="M15 20v2"/><path d="M2 9h2"/><path d="M2 15h2"/><path d="M20 9h2"/><path d="M20 15h2"/>'
  };
  function icon(name, cls) {
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || '') + '</svg>';
  }
  window.mzIcon = icon;

  /* ---------- المظهر ---------- */
  function isNightNow() { var h = new Date().getHours(); return h < 6 || h >= 18; }
  function applyTheme() {
    var pref = store.get(LS.theme, 'auto');
    try {
      var qp = new URLSearchParams(location.search).get('theme');
      if (qp === 'light' || qp === 'dark') pref = qp;
    } catch (e) {}
    var dark = pref === 'dark' || (pref === 'auto' && isNightNow());
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0e1319' : '#f4f5f7');
    $$('.seg[data-seg="theme"] button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-val') === pref);
    });
  }
  function applyFontSize() {
    var fs = store.get(LS.fs, 'md');
    var map = { sm: '15px', md: '16px', lg: '18px' };
    document.documentElement.style.setProperty('--fs', map[fs] || map.md);
    $$('.seg[data-seg="fs"] button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-val') === fs);
    });
  }
  function applyMotion() {
    var reduce = store.get(LS.motion, false);
    document.body.classList.toggle('reduce-motion', !!reduce);
    $$('.seg[data-seg="motion"] button').forEach(function (b) {
      b.classList.toggle('active', (b.getAttribute('data-val') === 'on') === !!reduce);
    });
  }
  function applyLang() {
    var hide = store.get(LS.lang, true);
    document.body.classList.toggle('hide-lang', !!hide);
    $$('[data-lang-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', hide ? 'false' : 'true');
      btn.innerHTML = icon('lang') + ' ' + (hide ? 'إظهار الترجمة والنطق' : 'إخفاء الترجمة والنطق');
    });
  }

  /* ---------- التقدم ---------- */
  var progress = store.get(LS.prog, []);
  function isDone(n) { return progress.indexOf(Number(n)) !== -1; }
  function setDone(n, on) {
    n = Number(n);
    var i = progress.indexOf(n);
    if (on && i === -1) progress.push(n);
    if (!on && i !== -1) progress.splice(i, 1);
    store.set(LS.prog, progress);
    paintProgress();
  }
  function paintProgress() {
    var total = LESSONS.length || 21;
    var done = progress.filter(function (n) { return n <= total; }).length;
    var pct = total ? Math.round(done / total * 100) : 0;
    var ring = $('#ringPath');
    if (ring) {
      var r = 16, c = 2 * Math.PI * r;
      ring.style.strokeDasharray = c;
      ring.style.strokeDashoffset = c - (c * pct / 100);
    }
    var miniTxt = $('#miniProgressText');
    if (miniTxt) miniTxt.textContent = done + ' من ' + total;
    var miniPct = $('#miniProgressPct');
    if (miniPct) miniPct.textContent = pct + '%';
    $$('.lesson-card').forEach(function (card) {
      var n = card.getAttribute('data-lesson');
      card.classList.toggle('is-done', isDone(n));
      var st = $('.status', card);
      if (st) st.textContent = isDone(n) ? 'تمت المذاكرة' : (card.getAttribute('data-time') || '');
    });
    $$('.nav-link[data-lesson]').forEach(function (a) {
      a.classList.toggle('done', isDone(a.getAttribute('data-lesson')));
    });
    var heroPct = $('#heroProgressPct');
    if (heroPct) heroPct.textContent = pct + '%';
  }

  /* ---------- التنقل ---------- */
  var ROUTES = ['home', 'lesson', 'tools', 'exams', 'bank', 'quiz', 'glossary', 'faq'];
  var TITLES = {
    home: 'الرئيسية',
    lesson: 'الدرس',
    tools: 'الحاسبات',
    exams: 'الاختبارات',
    bank: 'بنك الأسئلة',
    quiz: 'اختبر نفسك',
    glossary: 'المصطلحات',
    faq: 'أسئلة شائعة'
  };
  var pendingAnchor = null;

  function parseHash() {
    var h = (location.hash || '#/').replace(/^#\/?/, '');
    if (!h) return { route: 'home', param: null, anchor: null };
    var anchor = null;
    var at = h.indexOf('@');
    if (at !== -1) { anchor = h.slice(at + 1); h = h.slice(0, at); }
    var parts = h.split('/');
    var route = ROUTES.indexOf(parts[0]) !== -1 ? parts[0] : 'home';
    return { route: route, param: parts[1] || null, anchor: anchor };
  }

  function setActiveNav(route, param) {
    $$('.nav-link').forEach(function (a) { a.classList.remove('active'); });
    var sel = route === 'lesson' ? '.nav-link[data-lesson="' + param + '"]' : '.nav-link[data-route="' + route + '"]';
    var link = $(sel);
    if (link) link.classList.add('active');
  }

  function setCrumbs(route, param) {
    var el = $('#crumbs');
    if (!el) return;
    var html;
    if (route === 'home') {
      html = icon('home') + ' <b>تكنولوجيا المعلومات</b>';
    } else if (route === 'lesson') {
      var l = LESSONS.filter(function (x) { return x.n === Number(param); })[0];
      html = '<a href="#/">الرئيسية</a>' + icon('arrowLeft') + '<a href="#/">الدروس</a>' + icon('arrowLeft') + '<b>' + (l ? 'الدرس ' + l.n + ': ' + l.short : 'الدرس') + '</b>';
    } else {
      html = '<a href="#/">الرئيسية</a>' + icon('arrowLeft') + '<b>' + (TITLES[route] || '') + '</b>';
    }
    el.innerHTML = html;
  }

  function route() {
    var r = parseHash();
    var view = $('.view[data-view="' + r.route + '"]');
    if (!view) { view = $('.view[data-view="home"]'); r.route = 'home'; }
    $$('.view').forEach(function (v) { v.classList.remove('active'); });
    view.classList.add('active');
    setActiveNav(r.route, r.param);
    setCrumbs(r.route, r.param);
    if (r.route === 'lesson') {
      var n = Number(r.param);
      if (!LESSONS.some(function (l) { return l.n === n; })) n = 1;
      showLesson(n);
      store.set(LS.last, n);
    }
    if (r.route === 'exams') renderExamCards();
    if (r.route === 'bank') renderBank();
    closeNav();
    if (r.anchor) pendingAnchor = r.anchor;
    requestAnimationFrame(function () {
      if (pendingAnchor) {
        var target = document.getElementById(pendingAnchor);
        pendingAnchor = null;
        if (target) { target.scrollIntoView({ block: 'start' }); return; }
      }
      window.scrollTo(0, 0);
      observeReveals();
    });
    paintProgress();
    updateReadBar();
  }

  function showLesson(n) {
    $$('.view-lesson').forEach(function (v) {
      v.classList.toggle('active', Number(v.getAttribute('data-lesson')) === n);
    });
    var view = $('.view-lesson[data-lesson="' + n + '"]');
    var doneBtn = view ? $('[data-complete]', view) : null;
    if (doneBtn) {
      var on = isDone(n);
      doneBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      doneBtn.innerHTML = icon('check') + ' ' + (on ? 'تمت المذاكرة' : 'علّم كمذاكرة');
      doneBtn.classList.toggle('primary', !on);
    }
    buildToc(n);
    renderLessonQuiz(n);
  }

  /* ---------- فهرس الدرس ---------- */
  var tocObserver = null;
  function buildToc(n) {
    var view = $('.view-lesson[data-lesson="' + n + '"]');
    if (!view) return;
    var art = $('.lesson-content', view);
    var toc = $('[data-toc-list]', view);
    if (!art || !toc) return;
    var heads = $$('h3', art);
    toc.innerHTML = '';
    if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
    if (!heads.length) { var t0 = $('[data-toc]', view); if (t0) t0.style.display = 'none'; return; }
    var ol = document.createElement('ol');
    heads.forEach(function (h, i) {
      if (!h.id) h.id = 'L' + n + '-s' + (i + 1);
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#/lesson/' + n + '@' + h.id;
      a.textContent = h.textContent.trim();
      a.setAttribute('data-target', h.id);
      li.appendChild(a);
      ol.appendChild(li);
    });
    toc.appendChild(ol);
    if ('IntersectionObserver' in window) {
      tocObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            $$('a', toc).forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-target') === en.target.id); });
          }
        });
      }, { rootMargin: '-80px 0px -70% 0px', threshold: 0 });
      heads.forEach(function (h) { tocObserver.observe(h); });
    }
  }

  /* ---------- شريط القراءة ---------- */
  function updateReadBar() {
    var bar = $('#readBar');
    if (!bar) return;
    var active = $('.view.active');
    if (!active || !active.classList.contains('view-lesson')) { bar.style.width = '0'; return; }
    var st = window.scrollY || document.documentElement.scrollTop;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? Math.min(100, st / h * 100) : 0) + '%';
  }

  /* ---------- ظهور تدريجي ---------- */
  var revealObs = null;
  function observeReveals() {
    if (document.body.classList.contains('reduce-motion')) {
      $$('.reveal').forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach(function (el) { el.classList.add('in'); });
      return;
    }
    setTimeout(function () {
      $$('.view.active .reveal:not(.in)').forEach(function (el) { el.classList.add('in'); });
    }, 1400);
    if (!revealObs) {
      revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); revealObs.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    }
    $$('.view.active .reveal:not(.in)').forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- الشريط الجانبي ---------- */
  function openNav() {
    $('#sidebar').classList.add('open');
    $('#navOverlay').classList.add('open');
    $('#menuBtn').setAttribute('aria-expanded', 'true');
  }
  function closeNav() {
    $('#sidebar').classList.remove('open');
    $('#navOverlay').classList.remove('open');
    var b = $('#menuBtn');
    if (b) b.setAttribute('aria-expanded', 'false');
  }

  /* ---------- لوحة الإعدادات ---------- */
  function openSheet() {
    $('#settingsSheet').classList.add('open');
    $('#sheetBack').classList.add('open');
  }
  function closeSheet() {
    $('#settingsSheet').classList.remove('open');
    $('#sheetBack').classList.remove('open');
  }

  /* ---------- البحث ---------- */
  var searchIndex = null;
  function buildSearchIndex() {
    if (searchIndex) return searchIndex;
    searchIndex = [];
    LESSONS.forEach(function (l) {
      var lv = $('.view-lesson[data-lesson="' + l.n + '"]');
      var body = lv ? $('.lesson-content', lv) : null;
      searchIndex.push({
        kind: 'درس',
        title: 'الدرس ' + l.n + ' — ' + l.title,
        href: '#/lesson/' + l.n,
        text: l.title + ' ' + l.short + ' ' + (body ? body.textContent.replace(/\s+/g, ' ').slice(0, 5000) : '')
      });
      if (body) {
        $$('h3', body).forEach(function (h) {
          searchIndex.push({ kind: 'قسم', title: h.textContent.trim(), href: '#/lesson/' + l.n + (h.id ? '@' + h.id : ''), text: l.title });
        });
      }
    });
    BANK.forEach(function (q) {
      searchIndex.push({ kind: 'سؤال', title: q.q, href: '#/bank@q-' + q.id, text: q.why || '' });
    });
    $$('.gloss-item').forEach(function (it) {
      var en = $('.en', it), ar = $('.ar', it);
      searchIndex.push({ kind: 'مصطلح', title: (en ? en.textContent : '').trim(), href: '#/glossary', text: ar ? ar.textContent.trim() : '' });
    });
    $$('.faq-item').forEach(function (it) {
      var s = $('summary', it);
      searchIndex.push({ kind: 'سؤال شائع', title: s ? s.textContent.trim() : '', href: '#/faq', text: it.textContent.slice(0, 300) });
    });
    [{ t: 'الحاسبات', h: '#/tools', k: 'صفحة' }, { t: 'الاختبارات', h: '#/exams', k: 'صفحة' },
     { t: 'بنك الأسئلة', h: '#/bank', k: 'صفحة' }, { t: 'اختبر نفسك', h: '#/quiz', k: 'صفحة' },
     { t: 'المصطلحات', h: '#/glossary', k: 'صفحة' }, { t: 'أسئلة شائعة', h: '#/faq', k: 'صفحة' }].forEach(function (p) {
      searchIndex.push({ kind: p.k, title: p.t, href: p.h, text: '' });
    });
    return searchIndex;
  }
  function openPalette() {
    buildSearchIndex();
    $('#paletteBack').classList.add('open');
    var inp = $('#paletteInput');
    inp.value = '';
    renderPalette('');
    setTimeout(function () { inp.focus(); }, 30);
  }
  function closePalette() { $('#paletteBack').classList.remove('open'); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[\u064B-\u0652]/g, '').replace(/[^\w\u0600-\u06FF ]/g, '').trim();
  }
  function renderPalette(q) {
    var box = $('#paletteResults');
    var items = buildSearchIndex();
    q = (q || '').trim();
    var hits = !q ? items.filter(function (it) { return it.kind === 'صفحة' || it.kind === 'درس'; }).slice(0, 8)
      : items.filter(function (it) { return (it.title + ' ' + it.text).toLowerCase().indexOf(q.toLowerCase()) !== -1; }).slice(0, 12);
    if (!hits.length) { box.innerHTML = '<div class="empty">مفيش نتائج لـ «' + esc(q) + '»</div>'; return; }
    box.innerHTML = hits.map(function (it) {
      return '<a href="' + it.href + '" data-href="' + it.href + '"><span class="kind">' + it.kind + '</span><span>' + esc(it.title) + '</span></a>';
    }).join('');
    $$('a', box).forEach(function (a) { a.addEventListener('click', function () { closePalette(); }); });
  }

  /* ---------- الحاسبات ---------- */
  function fmt(x, d) {
    if (x === null || !isFinite(x)) return '—';
    var p = Math.pow(10, d === undefined ? 2 : d);
    return (Math.round(x * p) / p).toLocaleString('en-US', { maximumFractionDigits: d === undefined ? 2 : d });
  }
  function numVal(el) {
    if (!el) return null;
    var raw = String(el.value || '').replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 1632); }).replace(/,/g, '.').trim();
    if (!raw) return null;
    var v = parseFloat(raw);
    return isNaN(v) ? null : v;
  }
  var DIGITS = '0123456789ABCDEF';
  function parseInBase(str, base) {
    var s = String(str || '').toUpperCase().replace(/\s+/g, '');
    if (!s) return null;
    var intPart = s, fracPart = '';
    var dot = s.indexOf('.');
    if (dot !== -1) { intPart = s.slice(0, dot); fracPart = s.slice(dot + 1); }
    if (!intPart) intPart = '0';
    var val = 0, i, d;
    for (i = 0; i < intPart.length; i++) {
      d = DIGITS.indexOf(intPart[i]);
      if (d < 0 || d >= base) return null;
      val = val * base + d;
    }
    for (i = 0; i < fracPart.length; i++) {
      d = DIGITS.indexOf(fracPart[i]);
      if (d < 0 || d >= base) return null;
      val += d / Math.pow(base, i + 1);
    }
    return val;
  }
  function toBase(value, base, maxFrac) {
    if (value === null || !isFinite(value) || value < 0) return '—';
    var int = Math.floor(value), frac = value - int;
    var out = '', digits = [];
    if (int === 0) out = '0';
    while (int > 0) { digits.unshift(DIGITS[int % base]); int = Math.floor(int / base); }
    out = digits.join('') || '0';
    var f = frac, fracStr = '', guard = 0;
    while (f > 0 && guard < (maxFrac || 10)) {
      f *= base;
      var dg = Math.floor(f);
      fracStr += DIGITS[dg];
      f -= dg;
      guard++;
    }
    return fracStr ? out + '.' + fracStr : out;
  }
  function initBaseConverter() {
    var from = $('#convFrom'), to = $('#convTo'), inp = $('#convInput');
    if (!from || !inp) return;
    function update() {
      var b1 = Number(from.value), b2 = Number(to.value);
      var v = parseInBase(inp.value, b1);
      var out = $('#convOut'), steps = $('#convSteps');
      if (v === null) {
        if (out) out.textContent = '—';
        if (steps) steps.innerHTML = '<div>اكتب رقم صحيح في النظام المختار (رموز الأساس ' + b1 + ' بس).</div>';
        return;
      }
      var res = toBase(v, b2, 12);
      if (out) out.textContent = res;
      if (steps) {
        var lines = [];
        lines.push('(' + String(inp.value).toUpperCase() + ')' + b1 + ' = (' + toBase(v, 10, 12) + ')₁₀');
        if (b2 !== 10) lines.push('(' + toBase(v, 10, 12) + ')₁₀ = (' + res + ')' + b2);
        if (b1 === 2 && b2 === 16) lines.push('قسّم البتات مجموعات 4 من اليمين: ' + groupBits(String(inp.value), 4).join(' | '));
        if (b1 === 2 && b2 === 8) lines.push('قسّم البتات مجموعات 3 من اليمين: ' + groupBits(String(inp.value), 3).join(' | '));
        if (b1 === 16 && b2 === 2) lines.push('كل رقم هيكس = 4 بت: ' + String(inp.value).toUpperCase().split('').map(function (c) { return pad(toBase(parseInt(c, 16), 2), 4); }).join(' '));
        if (b1 === 8 && b2 === 2) lines.push('كل رقم ثماني = 3 بت: ' + String(inp.value).split('').map(function (c) { return pad(toBase(parseInt(c, 8), 2), 3); }).join(' '));
        steps.innerHTML = lines.map(function (l) { return '<div>' + esc(l) + '</div>'; }).join('');
      }
    }
    function pad(s, n) { while (s.length < n) s = '0' + s; return s; }
    function groupBits(s, n) {
      var t = String(s).replace(/\./g, '');
      while (t.length % n) t = '0' + t;
      var out = [];
      for (var i = 0; i < t.length; i += n) out.push(t.slice(i, i + n));
      return out;
    }
    ['input', 'change'].forEach(function (ev) {
      inp.addEventListener(ev, update);
      from.addEventListener(ev, update);
      to.addEventListener(ev, update);
    });
    $$('[data-conv-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-conv-preset').split(',');
        from.value = p[0]; to.value = p[1]; inp.value = p[2];
        update();
      });
    });
    update();
  }
  function initStorageCalc() {
    var size = $('#stSize'), unit = $('#stUnit'), item = $('#stItem'), itemUnit = $('#stItemUnit');
    if (!size || !item) return;
    function update() {
      var mult = { MB: 1, GB: 1000, TB: 1000000 };
      var s = numVal(size), it = numVal(item);
      var out = $('#stOut'), steps = $('#stSteps');
      if (s === null || it === null || it <= 0) {
        if (out) out.textContent = '—';
        if (steps) steps.innerHTML = '<div>اكتب سعة التخزين وحجم الملف الواحد.</div>';
        return;
      }
      var totalMB = s * (mult[unit.value] || 1);
      var oneMB = it * (mult[itemUnit.value] || 1);
      var count = totalMB / oneMB;
      if (out) out.textContent = fmt(Math.floor(count), 0) + ' ملف';
      if (steps) {
        var lines = [];
        lines.push('السعة = ' + fmt(s, 3) + ' ' + unit.value + ' = ' + fmt(totalMB, 0) + ' MB');
        lines.push('حجم الملف = ' + fmt(it, 3) + ' ' + itemUnit.value + ' = ' + fmt(oneMB, 3) + ' MB');
        lines.push('عدد الملفات = ' + fmt(totalMB, 0) + ' ÷ ' + fmt(oneMB, 3) + ' = ' + fmt(count, 2) + ' ≈ ' + fmt(Math.floor(count), 0));
        steps.innerHTML = lines.map(function (l) { return '<div>' + esc(l) + '</div>'; }).join('');
      }
    }
    ['input', 'change'].forEach(function (ev) {
      [size, unit, item, itemUnit].forEach(function (el) { if (el) el.addEventListener(ev, update); });
    });
    $$('[data-st-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-st-preset').split(',');
        size.value = p[0]; unit.value = p[1]; item.value = p[2]; itemUnit.value = p[3];
        update();
      });
    });
    update();
  }
  function initSkuReader() {
    var inp = $('#skuInput');
    if (!inp) return;
    function update() {
      var raw = String(inp.value || '').trim();
      var out = $('#skuOut'), steps = $('#skuSteps');
      var m = /^(Intel|AMD)?\s*(Core\s*i[3579]|Ryzen\s*[3579])?\s*-?\s*(\d{2})(\d{3})[A-Z]{0,2}$/i.exec(raw.replace(/\s+/g, ' '));
      if (!m) {
        if (out) out.textContent = '—';
        if (steps) steps.innerHTML = '<div>جرّب اسم زي i9-13900K أو Ryzen 5 5600X.</div>';
        return;
      }
      var gen = m[3], sku = m[4];
      if (out) out.textContent = 'الجيل ' + gen + ' · SKU ' + sku;
      if (steps) {
        var lines = [
          'الجيل (أول رقمين بعد اسم الفئة) = ' + gen,
          'رقم SKU = ' + sku + ' — كل ما يكبر، عادةً المعالج أقوى جوه نفس الفئة',
          'قارن مع معالجات نفس الفئة والجيل؛ الرقم لوحده مش مقياس كامل'
        ];
        steps.innerHTML = lines.map(function (l) { return '<div>' + esc(l) + '</div>'; }).join('');
      }
    }
    inp.addEventListener('input', update);
    $$('[data-sku-preset]').forEach(function (b) {
      b.addEventListener('click', function () { inp.value = b.getAttribute('data-sku-preset'); update(); });
    });
    update();
  }
  function initCalc() { initBaseConverter(); initStorageCalc(); initSkuReader(); }

  /* ---------- محرك الأسئلة ---------- */
  var runner = { list: [], answers: {}, submitted: false, hostId: null, meta: null };
  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function qItem(q) {
    return {
      type: 'mcq',
      ar: { question: q.q, options: q.o, correct: q.a, explain: q.why || '' },
      en: { question: q.q, options: q.o, correct: q.a, explain: q.en || q.why || '' },
      category: q.topic,
      lesson: q.lesson
    };
  }
  function startRun(hostId, items, meta) {
    runner = { list: items, answers: {}, submitted: false, hostId: hostId, meta: meta || null };
    var host = document.getElementById(hostId);
    if (host) host.innerHTML = '';
    renderRun();
    var box = document.getElementById(hostId);
    if (box) box.scrollIntoView({ block: 'start' });
  }
  function renderRun() {
    var host = document.getElementById(runner.hostId);
    if (!host) return;
    var head = '<div class="runner-head"><span class="chip">' + icon('list') + ' ' + runner.list.length + ' سؤال</span>' +
      '<span class="qa-count" id="runAnswered"></span>' +
      '<span style="margin-inline-start:auto"><button class="btn ghost sm" type="button" data-run-exit>رجوع</button></span></div>' +
      '<div class="lq-bar"><div class="lq-progress"><span id="runBar"></span></div></div>';
    var body = runner.list.map(function (item, idx) {
      var q = item.ar;
      var ans = runner.answers[idx];
      var answered = ans !== undefined;
      var opts = q.options.map(function (t, oi) {
        var cls = 'opt';
        if (answered) {
          if (oi === q.correct) cls += ' key';
          else if (oi === ans) cls += ' bad';
        }
        return '<button class="' + cls + '" type="button" data-ri="' + idx + '" data-a="' + oi + '">' +
          '<span class="mark">' + String.fromCharCode(1571 + oi) + '</span><span>' + esc(t) + '</span></button>';
      }).join('');
      var fb = '';
      if (answered) {
        var ok = ans === q.correct;
        fb = '<div class="lq-fb"><div class="lq-line"><span class="badge ' + (ok ? 'badge-correct' : 'badge-wrong') + '">' + (ok ? 'صح' : 'خطأ') + '</span>' +
          (ok ? '' : '<span class="lq-right">الإجابة الصحيحة: <b>' + esc(q.options[q.correct]) + '</b></span>') + '</div>' +
          (q.explain ? '<div class="lq-expl">' + esc(q.explain) + '</div>' : '') + '</div>';
      }
      var lessonRef = item.lesson ? '<a class="q-lesson" href="#/lesson/' + item.lesson + '">الدرس ' + item.lesson + '</a>' : '';
      return '<div class="q-card' + (answered ? (ans === q.correct ? ' correct' : ' wrong') : '') + '" data-ri-card="' + idx + '">' +
        '<div class="q-head"><span class="q-num">' + (idx + 1) + '</span><span class="q-type">اختيار من متعدد</span>' +
        '<span class="q-type" style="margin-inline-start:auto">' + lessonRef + '</span></div>' +
        '<div class="q-text">' + esc(q.question) + '</div><div class="opts">' + opts + '</div>' + fb + '</div>';
    }).join('');
    var result = '<div class="quiz-result' + (runner.submitted ? ' show' : '') + '" id="runResult"></div>';
    var actions = runner.submitted
      ? '<button class="btn primary" type="button" data-run-again>جرّب تاني</button>'
      : '<button class="btn primary" type="button" data-run-submit>صحّح لي</button>';
    host.innerHTML = head + body + result + '<div class="quiz-actions">' + actions + '</div>';
    updateRunProgress();
    if (runner.submitted) paintRunResult();
  }
  function updateRunProgress() {
    var answered = runner.list.filter(function (it, i) { return runner.answers[i] !== undefined; }).length;
    var el = document.getElementById('runAnswered');
    if (el) el.textContent = 'جاوبت ' + answered + ' من ' + runner.list.length;
    var bar = document.getElementById('runBar');
    if (bar) bar.style.width = (runner.list.length ? answered / runner.list.length * 100 : 0) + '%';
  }
  function paintRunResult() {
    var host = document.getElementById('runResult');
    if (!host) return;
    var correct = 0, byLesson = {};
    runner.list.forEach(function (item, i) {
      var ok = runner.answers[i] === item.ar.correct;
      if (ok) correct++;
      var key = item.lesson || '—';
      if (!byLesson[key]) byLesson[key] = { ok: 0, total: 0 };
      byLesson[key].total++;
      if (ok) byLesson[key].ok++;
    });
    var pct = Math.round(correct / runner.list.length * 100);
    var level = window.IT_LEVELS ? window.IT_LEVELS.filter(function (l) { return pct >= l.min; })[0] : null;
    var weak = Object.keys(byLesson).filter(function (k) { return byLesson[k].ok / byLesson[k].total < 0.7; })
      .sort(function (a, b) { return byLesson[a].ok / byLesson[a].total - byLesson[b].ok / byLesson[b].total; });
    host.innerHTML =
      '<div class="result-top">' +
        '<div class="result-score"><b>' + pct + '%</b><span>' + correct + ' من ' + runner.list.length + ' صح</span></div>' +
        '<div class="result-msg"><b>' + (level ? level.ar : '') + '</b>' +
        '<span>الأجزاء اللي محتاجة مراجعة تحت، وكل سؤال غلط في التصحيح فوق.</span></div>' +
      '</div>' +
      (weak.length ? '<div class="weak-box"><b>راجع الأول</b><ul>' + weak.slice(0, 6).map(function (k) {
        return '<li><a href="#/lesson/' + k + '">الدرس ' + k + '</a> — ' + byLesson[k].ok + ' من ' + byLesson[k].total + '</li>';
      }).join('') + '</ul></div>' : '');
    host.classList.add('show');
    if (runner.meta && runner.meta.examId) {
      var best = store.get(LS.examBest, {});
      if (!best[runner.meta.examId] || pct > best[runner.meta.examId]) {
        best[runner.meta.examId] = pct;
        store.set(LS.examBest, best);
      }
    }
    var bestAll = store.get(LS.best, 0);
    if (pct > bestAll) store.set(LS.best, pct);
  }

  /* ---------- الاختبارات ---------- */
  function renderExamCards() {
    var box = $('#examCards');
    if (!box || !EXAMS.length) return;
    var best = store.get(LS.examBest, {});
    box.innerHTML = EXAMS.map(function (ex) {
      var n = (ex.ids || []).length;
      return '<button class="exam-card" type="button" data-exam="' + ex.id + '">' +
        '<span class="q-count">' + n + ' سؤال</span>' +
        '<h3>' + esc(ex.ar) + '</h3>' +
        '<p>' + esc(ex.descAr) + '</p>' +
        (best[ex.id] ? '<span class="badge-best">أفضل نتيجة: ' + best[ex.id] + '%</span>' : '<span class="badge-best">لسه متحلش</span>') +
        '</button>';
    }).join('');
    $$('[data-exam]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-exam');
        var ex = EXAMS.filter(function (x) { return x.id === id; })[0];
        if (!ex) return;
        var items = (ex.ids || []).map(function (qid) {
          var q = BANK.filter(function (x) { return x.id === qid; })[0];
          return q ? qItem(q) : null;
        }).filter(Boolean);
        var wrap = $('#examRunner');
        if (wrap) wrap.style.display = '';
        startRun('examRunner', items, { examId: id });
        var t = $('#examRunnerTitle');
        if (t) t.textContent = ex.ar;
      });
    });
  }

  /* ---------- بنك الأسئلة ---------- */
  var bankBuilt = false;
  function renderBank() {
    var box = $('#bankList');
    if (!box) return;
    if (!bankBuilt) {
      var groups = {};
      BANK.forEach(function (q) { (groups[q.lesson] = groups[q.lesson] || []).push(q); });
      var order = Object.keys(groups).map(Number).sort(function (a, b) { return a - b; });
      box.innerHTML = order.map(function (ln) {
        var l = LESSONS.filter(function (x) { return x.n === ln; })[0];
        var items = groups[ln];
        return '<div class="qa-group" data-lesson="' + ln + '"><h3>الدرس ' + ln + (l ? ' — ' + esc(l.short) : '') +
          ' <span class="qa-count">(' + items.length + ' سؤال)</span></h3>' +
          items.map(function (q) {
            return '<div class="qa-item" id="q-' + q.id + '" data-kind="' + ln + '">' +
              '<div class="qa-q">' + esc(q.q) + '</div>' +
              '<ul class="qa-opts">' + q.o.map(function (t, i) {
                return '<li class="' + (i === q.a ? 'key' : '') + '">' + esc(t) + '</li>';
              }).join('') + '</ul>' +
              (q.why ? '<div class="qa-why">' + esc(q.why) + (q.en ? '<span class="en">' + esc(q.en) + '</span>' : '') + '</div>' : '') +
              '</div>';
          }).join('') + '</div>';
      }).join('');
      bankBuilt = true;
      var cnt = $('#bankCount');
      if (cnt) cnt.textContent = BANK.length + ' سؤال';
    }
    var active = $('.filter-btn.active');
    applyBankFilter(active ? active.getAttribute('data-filter') : 'all');
  }
  var UNIT_RANGE = (function () {
    var r = {}, L = window.IT_LESSONS || [], U = window.IT_UNITS || [];
    U.forEach(function (u) {
      var ns = L.filter(function (l) { return l.unit === u.id; }).map(function (l) { return l.n; });
      if (ns.length) r[u.id] = [Math.min.apply(null, ns), Math.max.apply(null, ns)];
    });
    return r;
  })();
  function applyBankFilter(f) {
    var range = UNIT_RANGE[f];
    $$('.qa-group').forEach(function (g) {
      var ln = Number(g.getAttribute('data-lesson'));
      var show = f === 'all' || (range && ln >= range[0] && ln <= range[1]);
      g.style.display = show ? '' : 'none';
    });
  }
  function initBank() {
    $$('.filter-btn[data-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.filter-btn[data-filter]').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        applyBankFilter(b.getAttribute('data-filter'));
      });
    });
  }

  /* ---------- المصطلحات ---------- */
  function initGlossary() {
    var items = $$('.gloss-item');
    var input = $('#glossSearch');
    if (input) {
      input.addEventListener('input', function () {
        var q = norm(input.value);
        var shown = 0;
        items.forEach(function (it) {
          var ok = !q || norm(it.textContent).indexOf(q) !== -1;
          it.style.display = ok ? '' : 'none';
          if (ok) shown++;
        });
        var c = $('#glossCount');
        if (c) c.textContent = shown + ' من ' + items.length;
      });
    }
    var c0 = $('#glossCount');
    if (c0) c0.textContent = items.length + ' من ' + items.length;
    var card = $('#flashCard');
    if (!card) return;
    var data = items.map(function (it) {
      var en = $('.en', it), ar = $('.ar', it), pron = $('.pron', it);
      return { en: (en ? en.textContent : '').trim(), ar: (ar ? ar.textContent : '').trim(), pron: (pron ? pron.textContent : '').trim() };
    }).filter(function (d) { return d.en; });
    if (!data.length) return;
    var i = 0, flipped = false, order = shuffle(data.map(function (_, k) { return k; }));
    function paint() {
      var d = data[order[i]];
      card.innerHTML = flipped
        ? '<div class="fc-back">' + esc(d.ar) + '<small>' + esc(d.pron) + '</small></div>'
        : '<div class="fc-en">' + esc(d.en) + '</div><div class="fc-hint">اضغط على الكارت تشوف المعنى</div>';
      var n = $('#flashPos');
      if (n) n.textContent = (i + 1) + ' / ' + data.length;
    }
    card.addEventListener('click', function () { flipped = !flipped; paint(); });
    var prev = $('#flashPrev'), next = $('#flashNext'), sh = $('#flashShuffle');
    if (prev) prev.addEventListener('click', function () { i = (i - 1 + data.length) % data.length; flipped = false; paint(); });
    if (next) next.addEventListener('click', function () { i = (i + 1) % data.length; flipped = false; paint(); });
    if (sh) sh.addEventListener('click', function () { order = shuffle(order); i = 0; flipped = false; paint(); });
    paint();
  }

  /* ---------- أسئلة شائعة ---------- */
  function initFaq() {
    var input = $('#faqSearch');
    if (!input) return;
    var items = $$('.faq-item');
    input.addEventListener('input', function () {
      var q = norm(input.value);
      var shown = 0;
      items.forEach(function (it) {
        var ok = !q || norm(it.textContent).indexOf(q) !== -1;
        it.style.display = ok ? '' : 'none';
        if (ok) shown++;
      });
      var c = $('#faqCount');
      if (c) c.textContent = shown + ' من ' + items.length;
    });
    var c0 = $('#faqCount');
    if (c0) c0.textContent = items.length + ' سؤال';
  }

  /* ---------- أسئلة نهاية الدرس ---------- */
  var LQ = window.IT_LESSON_QUIZ || {};
  var lqState = {};
  function lqIsRight(q, ans) {
    if (ans === undefined || ans === null || ans === '') return false;
    return Number(ans) === q.a;
  }
  function lqCard(q, i, ans) {
    var answered = ans !== undefined && ans !== null && ans !== '';
    var ok = answered && lqIsRight(q, ans);
    var opts = q.o.map(function (t, oi) {
      var cls = 'opt';
      if (answered) { if (oi === q.a) cls += ' key'; else if (oi === Number(ans)) cls += ' bad'; }
      return '<button class="' + cls + '" type="button" data-qi="' + i + '" data-a="' + oi + '">' +
        '<span class="mark">' + String.fromCharCode(1571 + oi) + '</span><span>' + esc(t) + '</span></button>';
    }).join('');
    var fb = '';
    if (answered) {
      fb = '<div class="lq-fb"><div class="lq-line"><span class="badge ' + (ok ? 'badge-correct' : 'badge-wrong') + '">' + (ok ? 'صح' : 'خطأ') + '</span>' +
        (ok ? '' : '<span class="lq-right">الإجابة الصحيحة: <b>' + esc(q.o[q.a]) + '</b></span>') + '</div>' +
        (q.why ? '<div class="lq-expl">' + esc(q.why) + '</div>' : '') + '</div>';
    }
    return '<div class="q-card' + (answered ? (ok ? ' correct' : ' wrong') : '') + '" data-lqi="' + i + '">' +
      '<div class="q-head"><span class="q-num">' + (i + 1) + '</span><span class="q-type">اختيار من متعدد</span></div>' +
      '<div class="q-text">' + esc(q.q) + '</div><div class="opts">' + opts + '</div>' + fb + '</div>';
  }
  function lqScore(host, qs, st) {
    var el = $('[data-lq-score]', host);
    if (!el) return;
    var answered = 0, correct = 0;
    qs.forEach(function (q, i) {
      var a = st[i];
      if (a !== undefined && a !== null && a !== '') { answered++; if (lqIsRight(q, a)) correct++; }
    });
    el.innerHTML = 'صح <b>' + correct + '</b> من ' + qs.length + ' · جاوبت ' + answered + ' من ' + qs.length;
  }
  function renderLessonQuiz(n) {
    var view = $('.view-lesson[data-lesson="' + n + '"]');
    if (!view) return;
    var art = $('article.lesson-main', view);
    var qs = LQ[n] || LQ[String(n)] || [];
    if (!art || !qs.length) return;
    var host = $('.lesson-quiz', art);
    if (host) { lqScore(host, qs, lqState[n] || {}); return; }
    host = document.createElement('section');
    host.className = 'lesson-quiz';
    host.innerHTML = '<h2 class="lq-title">اختبر نفسك في الدرس</h2>' +
      '<p class="lq-lead">عشرة أسئلة على الدرس ده بالظبط. اختار الإجابة ويظهرلك التصحيح والتفسير على طول.</p>' +
      '<div class="lq-bar"><span class="lq-score" data-lq-score></span><button class="btn ghost sm" type="button" data-lq-reset>أعد المحاولة</button></div>' +
      '<div class="lq-list" data-lq-list></div>';
    art.appendChild(host);
    var st = lqState[n] || (lqState[n] = store.get('it_lq' + n, {}) || {});
    var list = $('[data-lq-list]', host);
    list.innerHTML = qs.map(function (q, i) { return lqCard(q, i, st[i]); }).join('');
    lqScore(host, qs, st);
    function repaint(i) {
      var card = $('[data-lqi="' + i + '"]', list);
      if (card) card.outerHTML = lqCard(qs[i], i, st[i]);
      lqScore(host, qs, st);
      store.set('it_lq' + n, st);
    }
    list.addEventListener('click', function (e) {
      var b = e.target.closest('.opt');
      if (!b) return;
      var qi = Number(b.getAttribute('data-qi'));
      if (st[qi] !== undefined && st[qi] !== null && st[qi] !== '') return;
      st[qi] = Number(b.getAttribute('data-a'));
      repaint(qi);
    });
    var reset = $('[data-lq-reset]', host);
    if (reset) reset.addEventListener('click', function () {
      lqState[n] = {};
      st = lqState[n];
      store.set('it_lq' + n, st);
      list.innerHTML = qs.map(function (q, i) { return lqCard(q, i, st[i]); }).join('');
      lqScore(host, qs, st);
    });
  }

  /* ---------- اختبر نفسك ---------- */
  function initQuiz() {
    if (!BANK.length) return;
    function begin(count) {
      var items = shuffle(BANK).slice(0, count || 20).map(qItem);
      $('#quizIntro').style.display = 'none';
      $('#quizRunner').style.display = '';
      startRun('quizRunner', items, null);
    }
    $$('[data-quiz-count]').forEach(function (b) {
      b.addEventListener('click', function () { begin(Number(b.getAttribute('data-quiz-count'))); });
    });
  }

  /* ---------- تشغيل ---------- */
  function init() {
    applyTheme(); applyFontSize(); applyMotion(); applyLang();
    paintProgress();
    window.addEventListener('hashchange', route);
    route();
    window.addEventListener('scroll', updateReadBar, { passive: true });
    window.addEventListener('resize', updateReadBar);

    var menu = $('#menuBtn');
    if (menu) menu.addEventListener('click', openNav);
    var ov = $('#navOverlay');
    if (ov) ov.addEventListener('click', closeNav);
    var sc = $('#sidebarClose');
    if (sc) sc.addEventListener('click', closeNav);
    var sBtn = $('#settingsBtn');
    if (sBtn) sBtn.addEventListener('click', openSheet);
    var sClose = $('#sheetClose');
    if (sClose) sClose.addEventListener('click', closeSheet);
    var sBack = $('#sheetBack');
    if (sBack) sBack.addEventListener('click', closeSheet);

    $$('.seg').forEach(function (seg) {
      var key = seg.getAttribute('data-seg');
      seg.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        var v = b.getAttribute('data-val');
        if (key === 'theme') { store.set(LS.theme, v); applyTheme(); }
        if (key === 'fs') { store.set(LS.fs, v); applyFontSize(); }
        if (key === 'motion') { store.set(LS.motion, v === 'on'); applyMotion(); observeReveals(); }
      });
    });

    $$('[data-lang-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        store.set(LS.lang, !store.get(LS.lang, true));
        applyLang();
      });
    });
    $$('[data-complete]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var r = parseHash();
        if (r.route !== 'lesson') return;
        var n = Number(r.param);
        setDone(n, !isDone(n));
        showLesson(n);
      });
    });

    /* محرك الأسئلة: تفويض الأحداث */
    document.addEventListener('click', function (e) {
      var opt = e.target.closest('.q-card .opt');
      if (opt && opt.closest('#examRunner, #quizRunner')) {
        var host = opt.closest('#examRunner, #quizRunner');
        if (runner.submitted) return;
        var idx = Number(opt.getAttribute('data-ri'));
        runner.answers[idx] = Number(opt.getAttribute('data-a'));
        renderRun();
        return;
      }
      if (e.target.closest('[data-run-submit]')) {
        runner.submitted = true;
        renderRun();
        return;
      }
      if (e.target.closest('[data-run-again]')) {
        var again = runner.list.map(function (it) { return it; });
        runner.answers = {}; runner.submitted = false;
        renderRun();
        return;
      }
      if (e.target.closest('[data-run-exit]')) {
        var wrap = $('#examRunner');
        if (wrap) { wrap.style.display = 'none'; wrap.innerHTML = ''; }
        var qr = $('#quizRunner');
        if (qr) { qr.style.display = 'none'; qr.innerHTML = ''; $('#quizIntro').style.display = ''; }
        return;
      }
    });

    var st = $('#searchTrigger');
    if (st) st.addEventListener('click', openPalette);
    var pb = $('#paletteBack');
    if (pb) pb.addEventListener('click', function (e) { if (e.target === pb) closePalette(); });
    var pi = $('#paletteInput');
    if (pi) pi.addEventListener('input', function () { renderPalette(pi.value); });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
      else if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') { e.preventDefault(); openPalette(); }
      else if (e.key === 'Escape') { closePalette(); closeSheet(); closeNav(); }
    });

    initCalc();
    initQuiz();
    initGlossary();
    initFaq();
    initBank();

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(function () {});
      });
    }
    setInterval(function () {
      if (store.get(LS.theme, 'auto') === 'auto') applyTheme();
    }, 60000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
