/* home page + routing for the lesson */
(function () {
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function $(id) { return document.getElementById(id); }
  var N = (typeof window.TOTAL === 'number') ? window.TOTAL : 11;

  var LESSONS = [
    ['Hallo! Ich bin Nicole …', 'التحيات والتعريف بالنفس', 'A1.1'],
    ['Ich bin Journalistin.', 'المهنة والبيانات الشخصية', 'A1.1'],
    ['Das ist meine Mutter.', 'العيلة', 'A1.1'],
    ['Der Tisch ist schön!', 'الشراء والأثاث', 'A1.1'],
    ['Was ist das? – Das ist ein F.', 'الأشياء والمنتجات', 'A1.1'],
    ['Ich brauche kein Büro.', 'المكتب والتكنولوجيا', 'A1.1'],
    ['Du kannst wirklich toll …!', 'وقت الفراغ والمجاملة', 'A1.1'],
    ['Kein Problem. Ich habe Zeit!', 'المواعيد مع الأصحاب', 'A1.1'],
    ['Ich möchte was essen, Onkel Harry.', 'الأكل والعزومات', 'A1.2'],
    ['Ich steige jetzt in die U-Bahn ein.', 'السفر والمواصلات', 'A1.2'],
    ['Was hast du heute gemacht?', 'يومك والماضي', 'A1.2'],
    ['Was ist denn hier passiert?', 'المناسبات والماضي', 'A1.2'],
    ['Wir suchen das Hotel Maritim.', 'وصف الطريق', 'A1.2'],
    ['Wie findest du Ottos Haus?', 'السكن', 'A1.2'],
    ['In Giesing wohnt das Leben!', 'في المدينة', 'A1.2'],
    ['Wir haben hier ein Problem.', 'المواعيد', 'A1.2'],
    ['Wer will Popstar werden?', 'الخطط والأمنيات', 'A1.3'],
    ['Geben Sie ihm doch diesen Tee!', 'الصحة والمرض', 'A1.3'],
    ['Der hatte doch keinen Bauch!', 'الشكل والشخصية', 'A1.3'],
    ['Komm sofort runter!', 'شغل البيت', 'A1.3'],
    ['Bei Rot musst du stehen, bei Grün darfst du gehen.', 'القواعد', 'A1.3'],
    ['Am besten sind seine Schuhe!', 'اللبس', 'A1.3'],
    ['Ins Wasser gefallen?', 'الجو', 'A1.3'],
    ['Ich würde am liebsten jeden Tag feiern.', 'الأعياد والحفلات', 'A1.3']
  ];

  function readNum(k) { try { return parseInt(localStorage.getItem(k) || '0', 10) || 0; } catch (e) { return 0; } }
  function readSt() { try { return JSON.parse(localStorage.getItem('m1') || '{}'); } catch (e) { return {}; } }
  function savedScreen() { return Math.min(Math.max(readNum('m1scr'), 0), N - 1); }
  function started() { return savedScreen() > 0 || (readSt().words || 0) > 0; }

  /* ---------- toast ---------- */
  var tT;
  function toast(msg) {
    var t = $('toast'); if (!t) return;
    t.textContent = msg; t.classList.add('on');
    clearTimeout(tT); tT = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }

  /* ---------- lesson grid ---------- */
  var grid = $('lgrid');
  if (grid) {
    var ART = ['linear-gradient(155deg,#4B2A6B,#1A0F2E)','linear-gradient(155deg,#1F4A5C,#0B1B26)',
      'linear-gradient(155deg,#6B3A1F,#2A1206)','linear-gradient(155deg,#2E4B2A,#0E1A0C)',
      'linear-gradient(155deg,#5C1F3A,#26060F)','linear-gradient(155deg,#2A3A6B,#0B1026)'];
    var ROWS = [
      ['A1.1', 'الدروس ١–٨', 1, 8],
      ['A1.2', 'الدروس ٩–١٦', 8, 16],
      ['A1.3', 'الدروس ١٧–٢٤', 16, 24]
    ];
    ROWS.forEach(function (R) {
      var head = document.createElement('div');
      head.className = 'rowhead';
      head.innerHTML = '<b>' + R[0] + '</b><span>' + R[1] + '</span>';
      grid.appendChild(head);
      var row = document.createElement('div');
      row.className = 'lgrid';
      grid.appendChild(row);
      for (var i = R[2]; i < R[3]; i++) {
        var L = LESSONS[i]; if (!L) continue;
        var n = i + 1, open = n === 1;
        if (open) continue;                      /* lesson 1 lives in the hero */
        var b = document.createElement('button');
        b.className = 'poster soon';
        var cardTitle = L[0].replace(/\s*…/g, '').replace(/\s+([!?.,])/g, '$1').trim();
        b.innerHTML =
          '<div class="part" style="background:' + ART[i % ART.length] + '">' +
            '<span class="lvl">' + L[2] + '</span>' +
            '<span class="big">' + n + '</span>' +
            '<span class="state">قريبًا</span>' +
          '</div>' +
          '<div class="pt" dir="ltr" style="white-space:normal;display:block;-webkit-line-clamp:none;overflow:visible;overflow-wrap:break-word;hyphens:none">' + cardTitle + '</div>' +
          '<div class="pa">' + L[1] + '</div>';
        b.addEventListener('click', function () {
          toast('الدرس ده لسه مش جاهز — الدرس الأول جاهز كامل.');
        });
        row.appendChild(b);
      }
    });
  }


  /* ---------- home numbers ---------- */
  function paintHome() {
    var st = readSt();
    var dn = st.done || {};
    var got = ((dn.w || []).length + (dn.s || []).length + (dn.g || []).length);
    var pct = Math.round(got / 12 * 100);
    if ($('pFill')) $('pFill').style.width = pct + '%';
    if ($('pText')) $('pText').textContent = got
      ? 'خلصت ' + ar(got) + ' من ' + ar(12) + ' تمرين'
      : 'لسه ما بدأتش';
    var sb = $('startBtn');
    if (sb) sb.textContent = got ? 'كمّل الدرس' : 'ابدأ الدرس الأول';
  }

  /* ---------- routing ---------- */
  var HOME = $('home'), APP = $('app'), VOC = $('vocab');
  function showHome() {
    if (HOME) HOME.hidden = false;
    if (APP) APP.hidden = true;
    if (VOC) VOC.hidden = true;
    document.body.style.overflow = '';
    try { history.replaceState(null, '', location.pathname); } catch (e) { }
    paintHome();
  }
  function openLesson(at) {
    if (HOME) HOME.hidden = true;
    if (APP) APP.hidden = false;
    try { history.replaceState(null, '', '#lektion-1'); } catch (e) { }
    var target = (at === undefined) ? savedScreen() : at;
    if (typeof window.go === 'function') window.go(target);
    window.scrollTo(0, 0);
  }
  function openVocab() {
    if (HOME) HOME.hidden = true;
    if (APP) APP.hidden = true;
    if (VOC) { VOC.hidden = false; if (window.renderVocab) window.renderVocab(); }
    try { history.replaceState(null, '', '#words'); } catch (e) { }
    window.scrollTo(0, 0);
  }
  window.goHome = showHome;
  window.openVocab = openVocab;
  if ($('vocabBtn')) $('vocabBtn').addEventListener('click', openVocab);
  window.openLesson = openLesson;

  if ($('startBtn')) $('startBtn').addEventListener('click', function () { openLesson(); });
  if ($('rescueBtn')) $('rescueBtn').addEventListener('click', function () {
    openLesson(2);
    setTimeout(function () { toast('وضع الإنقاذ: التحيات (٢) → الجملة (٤) → النطق (٧)'); }, 300);
  });

  /* ---------- chips + progress sync ---------- */
  function paintChips(cur) {
    var box = $('chips'); if (!box) return;
    if (!box.children.length) {
      for (var i = 0; i < N; i++) {
        (function (i) {
          var c = document.createElement('button');
          c.className = 'chip'; c.textContent = ar(i + 1);
          c.addEventListener('click', function () { if (window.go) window.go(i); });
          box.appendChild(c);
        })(i);
      }
    }
    for (var j = 0; j < box.children.length; j++) {
      var e = box.children[j];
      e.className = 'chip' + (j === cur ? ' on' : (j < cur ? ' done' : ''));
    }
  }
  if (typeof window.go === 'function') {
    var inner = window.go;
    window.go = function (n) {
      inner(n);
      paintChips(n);
      try { localStorage.setItem('m1scr', String(n)); } catch (e) { }
    };
  }
  window.paintChips = paintChips;

  /* ---------- theme ---------- */
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('theme', t); } catch (e) { }
    var b = $('themeBtn');
    if (b) b.innerHTML = t === 'dark'
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/></svg>';
    var mc = document.querySelector('meta[name="theme-color"]');
    if (mc) mc.setAttribute('content', t === 'dark' ? '#0E0A1A' : '#F8F9FA');
  }
  if ($('themeBtn')) $('themeBtn').addEventListener('click', function () {
    var now = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(now);
  });
  setTheme(document.documentElement.getAttribute('data-theme') || 'light');

  /* ---------- install ---------- */
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e;
    var bar = $('installBar'), btn = $('installBtn');
    if (bar) bar.classList.add('show');
    if (btn) btn.hidden = false;
  });
  function doInstall() {
    if (!deferred) { toast('من قايمة المتصفح: «إضافة إلى الشاشة الرئيسية».'); return; }
    deferred.prompt();
    deferred.userChoice && deferred.userChoice.then(function () { deferred = null; });
  }
  if ($('installGo')) $('installGo').addEventListener('click', doInstall);
  if ($('installBtn')) $('installBtn').addEventListener('click', doInstall);

  /* ---------- service worker ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { });
    });
  }

  /* ---------- boot ---------- */
  var isLesson = /lektion/.test(location.hash);
  var mScreen = (location.hash.match(/lektion-\d+\/(\d+)/) || [])[1];
  if (/^#words/.test(location.hash)) { openVocab(); }
  else if (isLesson) { openLesson(mScreen !== undefined ? Math.min(+mScreen, N - 1) : savedScreen()); }
  else { showHome(); }
  if (typeof window.cur === 'number') paintChips(window.cur);
})();
