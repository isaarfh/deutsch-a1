/* ---------- artwork: the Muse paintings ---------- */
var ART_SCENE = "<div class=\"scenewrap\"><img src=\"bild-scene.jpg\" alt=\"اتنين بيتقابلوا قدام كافيه في شارع في برلين بالليل\" width=\"900\" height=\"600\" loading=\"eager\" fetchpriority=\"high\" decoding=\"async\"><button class=\"hot\" data-say=\"Guten Tag!\" aria-label=\"Guten Tag!\" style=\"left:33%;top:16%;width:15%;height:55%\"></button><button class=\"hot\" data-say=\"Wie heißt du?\" aria-label=\"Wie heißt du?\" style=\"left:52%;top:25%;width:15%;height:52%\"></button><button class=\"hot\" data-say=\"das Fenster\" aria-label=\"das Fenster\" style=\"left:2%;top:2%;width:30%;height:70%\"></button><button class=\"hot\" data-say=\"die Lampe\" aria-label=\"die Lampe\" style=\"left:69%;top:20%;width:9%;height:24%\"></button><button class=\"hot\" data-say=\"der Mond\" aria-label=\"der Mond\" style=\"left:86%;top:2%;width:10%;height:12%\"></button><button class=\"hot\" data-say=\"die Straße\" aria-label=\"die Straße\" style=\"left:0%;top:88%;width:100%;height:12%\"></button></div>";
var ART_WORDS = {"Guten Tag": "bild-w01.jpg", "Guten Morgen": "bild-w02.jpg", "Guten Abend": "bild-w03.jpg", "Tschüss": "bild-w04.jpg", "Hallo": "bild-w05.jpg", "Ich heiße …": "bild-w06.jpg", "Wie heißt du?": "bild-w07.jpg", "Wie heißen Sie?": "bild-w08.jpg", "Woher kommst du?": "bild-w09.jpg", "Ich komme aus …": "bild-w10.jpg", "kommen": "bild-w11.jpg", "aus": "bild-w12.jpg", "Ägypten": "bild-w13.jpg", "Deutschland": "bild-w14.jpg"};

var BOOTING = true;
/* ===== Lektion 1: tabs (كلمات / الجمل / القواعد) + exercises + tappable scene ===== */
var AR = '٠١٢٣٤٥٦٧٨٩';
function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }

var deVoice = null;
function pick() { var v = window.speechSynthesis ? speechSynthesis.getVoices() : []; deVoice = v.filter(function (x) { return /^de/i.test(x.lang); })[0] || null; }
if (window.speechSynthesis) { pick(); speechSynthesis.onvoiceschanged = pick; }
function say(t, cb, rate) {
  if (!window.speechSynthesis) { if (cb) cb(); return; }
  try { speechSynthesis.cancel(); } catch (e) { }
  var u = new SpeechSynthesisUtterance(t);
  u.lang = 'de-DE'; if (deVoice) u.voice = deVoice; u.rate = rate || .88;
  if (cb) u.onend = cb;
  speechSynthesis.speak(u);
}
function artify(s) {
  return String(s).replace(/^(der|die|das)\s+/i, function (m, a) {
    return '<span class="art ' + a.toLowerCase() + '">' + a + '</span> ';
  });
}
function $(id) { return document.getElementById(id); }

/* ---------- state ---------- */
var st = { words: 0, sent: 0, rec: 0, done: { w: [], s: [], g: [] } };
try {
  var s0 = JSON.parse(localStorage.getItem('m1') || '{}');
  st = { words: s0.words || 0, sent: s0.sent || 0, rec: s0.rec || 0, done: s0.done || { w: [], s: [], g: [] } };
  if (!st.done.w) st.done = { w: [], s: [], g: [] };
} catch (e) { }
function save() { try { localStorage.setItem('m1', JSON.stringify(st)); } catch (e) { } }

/* ---------- lesson 1 content ---------- */
var WORDS = [
  ['Guten Tag', 'نهارك سعيد', 'تحية', 'Guten Tag!'],
  ['Guten Morgen', 'صباح الخير', 'تحية', 'Guten Morgen!'],
  ['Guten Abend', 'مساء الخير', 'تحية', 'Guten Abend!'],
  ['Tschüss', 'سلام (بين الأصحاب)', 'تحية', 'Tschüss!'],
  ['Hallo', 'أهلاً', 'تحية', 'Hallo!'],
  ['Ich heiße …', 'أنا اسمي …', 'تعرّف', 'Ich heiße Sara.'],
  ['Wie heißt du?', 'إنت اسمك إيه؟', 'تعرّف', 'Wie heißt du?'],
  ['Wie heißen Sie?', 'حضرتك اسمك إيه؟ (رسمي)', 'تعرّف', 'Wie heißen Sie?'],
  ['Woher kommst du?', 'إنت منين؟', 'البلد', 'Woher kommst du?'],
  ['Ich komme aus …', 'أنا من …', 'البلد', 'Ich komme aus Ägypten.'],
  ['kommen', 'أجي / أنا من', 'البلد', 'kommen'],
  ['aus', 'من (بلد)', 'البلد', 'aus'],
  ['Ägypten', 'مصر', 'البلد', 'Ägypten'],
  ['Deutschland', 'ألمانيا', 'البلد', 'Deutschland']
];
var COUNTRIES = [
  ['Deutschland', 'ألمانيا', 'aus Deutschland', 'linear-gradient(#111 33.33%,#dd0000 33.33% 66.66%,#ffce00 66.66%)', ''],
  ['Ägypten', 'مصر', 'aus Ägypten', 'linear-gradient(#ce1126 33.33%,#fff 33.33% 66.66%,#111 66.66%)', ''],
  ['Österreich', 'النمسا', 'aus Österreich', 'linear-gradient(#ed2939 33.33%,#fff 33.33% 66.66%,#ed2939 66.66%)', ''],
  ['die Schweiz', 'سويسرا', 'aus der Schweiz', '#d52b1e', '+'],
  ['Spanien', 'إسبانيا', 'aus Spanien', 'linear-gradient(#aa151b 25%,#f1bf00 25% 75%,#aa151b 75%)', ''],
  ['Italien', 'إيطاليا', 'aus Italien', 'linear-gradient(90deg,#009246 33.33%,#fff 33.33% 66.66%,#ce2b37 66.66%)', ''],
  ['Frankreich', 'فرنسا', 'aus Frankreich', 'linear-gradient(90deg,#0055a4 33.33%,#fff 33.33% 66.66%,#ef4135 66.66%)', ''],
  ['Polen', 'بولندا', 'aus Polen', 'linear-gradient(#fff 50%,#dc143c 50%)', '']
];
var SENT = [
  ['Guten Tag! Ich heiße Sara.', 'أهلاً! أنا اسمي سارة', 'تسلّم وتقول اسمك'],
  ['Hallo! Ich bin Isaac.', 'أهلاً! أنا إسحاق', 'تعرّف بنفسك'],
  ['Wie heißt du?', 'إنت اسمك إيه؟', 'تسأل حد عن اسمه'],
  ['Wie heißen Sie?', 'حضرتك اسمك إيه؟', 'نفس السؤال بشكل رسمي'],
  ['Ich komme aus Ägypten.', 'أنا من مصر', 'تقول بلدك'],
  ['Woher kommst du?', 'إنت منين؟', 'تسأل حد عن بلده'],
  ['Ich spreche Deutsch und Englisch.', 'أنا بتكلم ألماني وإنجليزي', 'تقول بتتكلم إيه']
];
var DICT = { Guten: 'تحية', Tag: 'يوم', Ich: 'أنا', heiße: 'أُسمّى', Sara: 'اسم', Hallo: 'أهلاً', bin: 'أكون',
  komme: 'أجي / أنا من', aus: 'من (بلد)', Ägypten: 'مصر', Und: 'و', du: 'أنت', Deutschland: 'ألمانيا',
  spreche: 'أتكلم', Deutsch: 'الألمانية', und: 'و', Englisch: 'الإنجليزية', Wie: 'إزاي', heißt: 'بتتسمى',
  Woher: 'منين', Isaac: 'اسم', Sie: 'حضرتك', sprechen: 'بتتكلموا' };
var GRAM = [
  { t: 'الفعل بيتغير مع اللي بتكلمه', b: 'الألماني بيصرّف الفعل. نفس الفعل، آخر مختلف حسب الفاعل.', rows: [['ich', 'heiße', 'komme'], ['du', 'heißt', 'kommst'], ['Sie', 'heißen', 'kommen']], note: 'مع ich بناخد -e، ومع du بناخد -st. مع Sie الرسمي الفعل بيرجع لصورته الأصلية.' },
  { t: 'الرسمي والودّي <span class="de" dir="ltr">du / Sie</span>', b: 'du للصاحب والعيلة، Sie للرسمي والغريب.', rows: [['مع صاحبك', 'Wie heißt du?', 'Woher kommst du?'], ['مع المدير', 'Wie heißen Sie?', 'Woher kommen Sie?']], note: 'Sie الرسمي دايمًا بحرف كبير، والفعل معاه زي هما.' },
  { t: 'أدوات السؤال <span class="de" dir="ltr">Wie / Woher</span>', b: 'أداة السؤال بتيجي الأول، والفعل بعدها على طول.', rows: [['Wie', 'heißt du?', 'إنت اسمك إيه؟'], ['Woher', 'kommst du?', 'إنت منين؟']], note: 'لاحظ: du kommst ← Woher kommst du؟ الفعل بينزل قبل الفاعل.' },
  { t: 'البلد مع <span class="de" dir="ltr">aus</span>', b: 'البلد بتيجي بعد aus من غير أداة، إلا المؤنث.', rows: [['aus Ägypten', 'مصر', 'من غير أداة'], ['aus Deutschland', 'ألمانيا', 'من غير أداة'], ['aus der Schweiz', 'سويسرا', 'مؤنث ← der']], note: 'سويسرا بس اللي بتاخد der، لأنها die Schweiz.' }
];

/* ---------- one drawn scene for the lesson ---------- */
function sceneSVG() { return ART_SCENE; }

/* ---------- one small drawing per word ---------- */
var ICON = {
  'Guten Tag': '<circle cx="24" cy="18" r="8" fill="#F59E0B"/><g stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round"><path d="M24 5v-3M24 34v-3M11 18H8M40 18h-3M15 9l-2-2M33 27l2 2M33 9l2-2M15 27l-2 2"/></g>',
  'Guten Morgen': '<path d="M4 32h40" stroke="#1E3A5F" stroke-width="2.6" stroke-linecap="round"/><path d="M24 32a11 11 0 0 1 22 0z" fill="#F59E0B" transform="translate(-11,0)"/><g stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round"><path d="M24 10V6M10 18H6M42 18h-4M13 9l-3-3M35 9l3-3"/></g>',
  'Guten Abend': '<path d="M30 8a14 14 0 1 0 0 26 18 18 0 0 1 0-26z" fill="#FFE9C0"/><circle cx="12" cy="34" r="2" fill="#F59E0B"/><circle cx="20" cy="40" r="1.6" fill="#F59E0B"/>',
  'Tschüss': '<path d="M14 30V16a3 3 0 0 1 6 0v6-9a3 3 0 0 1 6 0v9-6a3 3 0 0 1 6 0v12c0 7-5 12-11 12s-11-5-11-12z" fill="#E7B48B" stroke="#1E3A5F" stroke-width="2"/><g stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round"><path d="M36 14l4-3M37 20h5M36 26l4 3"/></g>',
  'Hallo': '<rect x="6" y="10" width="36" height="24" rx="10" fill="#1E3A5F"/><path d="M16 34l-2 8 12-8z" fill="#1E3A5F"/><circle cx="17" cy="22" r="2.2" fill="#fff"/><circle cx="24" cy="22" r="2.2" fill="#fff"/><circle cx="31" cy="22" r="2.2" fill="#fff"/>',
  'Ich heiße …': '<rect x="10" y="8" width="28" height="18" rx="4" fill="#1E3A5F"/><rect x="10" y="28" width="28" height="4" rx="2" fill="#F59E0B"/><path d="M24 34l-6 8v-8z" fill="#1E3A5F"/><path d="M17 17h14M17 21h9" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>',
  'Wie heißt du?': '<rect x="4" y="8" width="24" height="18" rx="8" fill="#F59E0B"/><rect x="22" y="24" width="22" height="16" rx="7" fill="#1E3A5F"/><text x="33" y="37" text-anchor="middle" font-family="Jakarta,sans-serif" font-size="12" font-weight="700" fill="#fff">?</text>',
  'Wie heißen Sie?': '<rect x="8" y="6" width="32" height="20" rx="8" fill="#1E3A5F"/><path d="M24 26l-6 8v-8z" fill="#1E3A5F"/><path d="M24 34l-4 8h8z" fill="#F59E0B"/><text x="24" y="21" text-anchor="middle" font-family="Jakarta,sans-serif" font-size="11" font-weight="700" fill="#fff">?</text>',
  'Woher kommst du?': '<circle cx="24" cy="24" r="16" fill="#1E3A5F"/><path d="M8 24h32M24 8c8 8 8 24 0 32M24 8c-8 8-8 24 0 32" stroke="#F8F9FA" stroke-width="2" fill="none"/><circle cx="34" cy="14" r="5" fill="#F59E0B"/>',
  'Ich komme aus …': '<path d="M24 6c7 0 12 5 12 12 0 9-12 22-12 22S12 27 12 18c0-7 5-12 12-12z" fill="#E11D48"/><circle cx="24" cy="18" r="5" fill="#fff"/>',
  'kommen': '<circle cx="20" cy="10" r="5" fill="#1E3A5F"/><path d="M20 16v12l-6 12M20 28l7 12" stroke="#1E3A5F" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M30 22h12M38 18l4 4-4 4" stroke="#F59E0B" stroke-width="2.6" stroke-linecap="round" fill="none"/>',
  'aus': '<rect x="6" y="8" width="18" height="32" rx="3" fill="#1E3A5F"/><circle cx="20" cy="24" r="1.8" fill="#F59E0B"/><path d="M28 24h12M36 19l5 5-5 5" stroke="#F59E0B" stroke-width="2.8" stroke-linecap="round" fill="none"/>',
  'Ägypten': '<path d="M10 38h30L25 12z" fill="#F59E0B"/><path d="M25 12l-8 26h16z" fill="#D97706"/><rect x="6" y="38" width="38" height="3" rx="1.5" fill="#1E3A5F"/>',
  'Deutschland': '<rect x="8" y="10" width="32" height="9" fill="#111"/><rect x="8" y="19" width="32" height="9" fill="#DD0000"/><rect x="8" y="28" width="32" height="9" fill="#FFCE00"/>'
};

/* ---------- exercises: five kinds ---------- */
var EX = {
  w: [
    { type: 'match', q: 'وصّل كل تحية بمعناها', pairs: [['Guten Tag', 'نهارك سعيد'], ['Guten Morgen', 'صباح الخير'], ['Guten Abend', 'مساء الخير'], ['Tschüss', 'سلام بين الأصحاب'], ['Hallo', 'أهلاً']] },
    { type: 'listen', q: 'اسمع واختار التحية اللي سمعتها', say: 'Guten Abend', opts: ['Guten Abend', 'Guten Morgen', 'Guten Tag'], a: 0, hint: 'Abend = مساء، Morgen = صبح.' },
    { type: 'gap', q: 'كمّل الجملة', parts: ['Ich ', ' Sara.'], opts: ['heiße', 'heißt', 'heißen'], a: 0, hint: 'مع ich بنقول heiße.' },
    { type: 'mc', q: '«Woher kommst du?» معناها إيه؟', opts: ['إنت منين؟', 'إنت اسمك إيه؟', 'إنت ساكن فين؟'], a: 0, hint: 'Woher = منين.' }
  ],
  s: [
    { type: 'arrange', q: 'رتّب الكلمات: تسأل حد عن بلده', words: ['du', 'Woher', 'kommst'], answer: ['Woher', 'kommst', 'du'], hint: 'أداة السؤال الأول، وبعدها الفعل.' },
    { type: 'arrange', q: 'رتّب الكلمات: تقول إنك من مصر', words: ['aus', 'Ich', 'Ägypten', 'komme'], answer: ['Ich', 'komme', 'aus', 'Ägypten'], hint: 'Ich komme aus + البلد.' },
    { type: 'mc', q: 'سارة قالت: Ich komme aus Deutschland. هي منين؟', opts: ['ألمانيا', 'مصر', 'سويسرا'], a: 0, hint: 'Deutschland = ألمانيا.' },
    { type: 'gap', q: 'كمّل: أنا من مصر', parts: ['Ich komme ', ' Ägypten.'], opts: ['aus', 'von', 'der'], a: 0, hint: 'aus + البلد من غير أداة.' }
  ],
  g: [
    { type: 'gap', q: 'كمّل: إنت اسمك إيه؟', parts: ['Wie ', ' du?'], opts: ['heißt', 'heiße', 'heißen'], a: 0, hint: 'مع du: heißt.' },
    { type: 'gap', q: 'كمّل: أنا من سويسرا', parts: ['Ich komme aus ', ' Schweiz.'], opts: ['der', 'die', 'das'], a: 0, hint: 'die Schweiz ← aus der Schweiz.' },
    { type: 'mc', q: 'بتكلم مديرك، تسأله عن اسمه إزاي؟', opts: ['Wie heißen Sie?', 'Wie heißt du?', 'Wie heiße ich?'], a: 0, hint: 'الرسمي: Sie + heißen.' },
    { type: 'match', q: 'وصّل الصاحب بالرسمي', pairs: [['Wie heißt du?', 'Wie heißen Sie?'], ['Woher kommst du?', 'Woher kommen Sie?'], ['Ich heiße Sara.', 'Mein Name ist Sara.']] }
  ]
};

function done(key, i) { return (st.done[key] || []).indexOf(i) > -1; }
function mark(key, i) { if (!st.done[key]) st.done[key] = []; if (!done(key, i)) { st.done[key].push(i); save(); paintProgress(); } }

function exCard(ex, key, i) {
  var c = document.createElement('div');
  c.className = 'card ex' + (done(key, i) ? ' ok' : '');
  var h = document.createElement('div');
  h.className = 'exq';
  h.innerHTML = '<span class="exn">' + ar(i + 1) + '</span><span>' + ex.q + '</span>' + (done(key, i) ? '<b class="tickok">✓</b>' : '');
  c.appendChild(h);
  var body = document.createElement('div');
  body.className = 'exb';
  c.appendChild(body);
  var fb = document.createElement('div'); fb.className = 'fb'; c.appendChild(fb);
  if (done(key, i)) { body.innerHTML = '<div class="note" style="margin:0">خلصتها ✓</div>'; return c; }

  var covers = wordsInEx(ex);
  function win(msg) {
    fb.className = 'fb ok'; fb.textContent = msg; c.classList.add('ok'); mark(key, i);
    st.wok = st.wok || {};
    for (var q = 0; q < covers.length; q++) st.wok[covers[q]] = 1;
    save(); paintAllWords();
    try { c.dispatchEvent(new CustomEvent('exwin')); } catch (e) { }
  }
  function lose(msg) { fb.className = 'fb bad'; fb.textContent = msg; }

  if (ex.type === 'mc' || ex.type === 'listen') {
    if (ex.type === 'listen') {
      var pb = document.createElement('button');
      pb.className = 'btn ghost sm'; pb.textContent = '🔊 اسمع';
      pb.addEventListener('click', function () { say(ex.say); });
      body.appendChild(pb);
      var gapd = document.createElement('div'); gapd.style.height = '10px'; body.appendChild(gapd);
    }
    var list = document.createElement('div'); list.className = 'optlist';
    ex.opts.forEach(function (o, k) {
      var b = document.createElement('button'); b.className = 'opt'; b.textContent = o;
      b.addEventListener('click', function () {
        if (k === ex.a) { b.classList.add('ok'); win('صح ✓'); }
        else { b.classList.add('bad'); lose(ex.hint); setTimeout(function () { b.classList.remove('bad'); }, 900); }
      });
      list.appendChild(b);
    });
    body.appendChild(list);
  }

  if (ex.type === 'gap') {
    var line = document.createElement('div'); line.className = 'gapline';
    var slot = document.createElement('span'); slot.className = 'slot'; slot.textContent = '…';
    line.appendChild(document.createTextNode(ex.parts[0]));
    line.appendChild(slot);
    line.appendChild(document.createTextNode(ex.parts[1]));
    body.appendChild(line);
    var bank = document.createElement('div'); bank.className = 'blocks';
    ex.opts.forEach(function (o, k) {
      var b = document.createElement('button'); b.className = 'blk'; b.textContent = o;
      b.addEventListener('click', function () {
        slot.textContent = o; slot.classList.add('filled');
        if (k === ex.a) { win('صح ✓'); slot.classList.add('ok'); }
        else { lose(ex.hint); slot.classList.add('bad'); setTimeout(function () { slot.textContent = '…'; slot.className = 'slot'; }, 1000); }
      });
      bank.appendChild(b);
    });
    body.appendChild(bank);
  }

  if (ex.type === 'arrange') {
    var ans = document.createElement('div'); ans.className = 'answer';
    var pool = document.createElement('div'); pool.className = 'blocks';
    var picked = [];
    ex.words.forEach(function (w) {
      var b = document.createElement('button'); b.className = 'blk'; b.textContent = w;
      b.addEventListener('click', function () {
        if (b.disabled) return;
        b.disabled = true; b.style.opacity = '.35';
        picked.push(w);
        var s = document.createElement('span'); s.className = 'blk'; s.textContent = w;
        s.addEventListener('click', function () {
          picked.splice(picked.indexOf(w), 1); s.remove(); b.disabled = false; b.style.opacity = '';
        });
        ans.appendChild(s);
      });
      pool.appendChild(b);
    });
    body.appendChild(ans); body.appendChild(pool);
    var chk = document.createElement('button'); chk.className = 'btn sm'; chk.textContent = 'تحقّق';
    chk.addEventListener('click', function () {
      if (picked.join(' ') === ex.answer.join(' ')) win('صح ✓ ' + ex.answer.join(' '));
      else lose(ex.hint);
    });
    body.appendChild(chk);
  }

  if (ex.type === 'match') {
    var wrap = document.createElement('div'); wrap.className = 'match';
    var left = document.createElement('div'), right = document.createElement('div');
    left.className = 'mcol'; right.className = 'mcol';
    var sel = null, solved = 0;
    var rights = ex.pairs.map(function (p, k) { return [p[1], k]; });
    rights.sort(function () { return Math.random() - .5; });
    function tap(b, col) {
      if (b.classList.contains('ok')) return;
      if (sel && sel.el === b) { b.classList.remove('sel'); sel = null; return; }
      if (!sel || sel.col === col) {
        if (sel) sel.el.classList.remove('sel');
        sel = { el: b, k: b.dataset.k, col: col };
        b.classList.add('sel');
        fb.className = 'fb'; fb.textContent = '';
        return;
      }
      if (sel.k === b.dataset.k) {
        sel.el.classList.remove('sel'); sel.el.classList.add('ok'); b.classList.add('ok');
        sel = null; solved++;
        fb.className = 'fb ok'; fb.textContent = 'صح ✓ ' + ar(solved) + ' من ' + ar(ex.pairs.length);
        if (solved === ex.pairs.length) win('كلهم صح ✓');
      } else {
        lose('مش دي. جرّب تاني.');
        b.classList.add('bad'); setTimeout(function () { b.classList.remove('bad'); }, 700);
      }
    }
    ex.pairs.forEach(function (p, k) {
      var b = document.createElement('button'); b.className = 'mitem'; b.textContent = p[0]; b.setAttribute('dir', 'ltr');
      b.dataset.k = k;
      b.addEventListener('click', function () { tap(b, 0); });
      left.appendChild(b);
    });
    rights.forEach(function (r) {
      var b = document.createElement('button'); b.className = 'mitem'; b.textContent = r[0]; b.dataset.k = r[1];
      b.addEventListener('click', function () { tap(b, 1); });
      right.appendChild(b);
    });
    wrap.appendChild(left); wrap.appendChild(right);
    body.appendChild(wrap);
    var mnote = document.createElement('div'); mnote.className = 'mnote'; mnote.textContent = 'ابدأ من أي عمود.';
    body.appendChild(mnote);
  }
  return c;
}

function renderEx(key) {
  var host = $('ex-' + key); if (!host) return;
  host.innerHTML = '';
  var head = document.createElement('div');
  head.className = 'sechead'; head.style.margin = '22px 0 8px';
  head.innerHTML = '<b>تمارين</b><span class="count">' + ar(EX[key].length) + ' تمارين</span>';
  host.appendChild(head);
  var flow = document.createElement('div'); flow.className = 'exflow';
  var cards = EX[key].map(function (ex, i) {
    var c = exCard(ex, key, i); c.classList.add('excard'); flow.appendChild(c); return c;
  });
  host.appendChild(flow);
  var nav = document.createElement('div'); nav.className = 'exnav';
  var step = document.createElement('span'); step.className = 'exstep';
  var prev = document.createElement('button'); prev.className = 'btn ghost sm'; prev.textContent = 'السابق';
  var next = document.createElement('button'); next.className = 'btn ghost sm'; next.textContent = 'التالي';
  nav.appendChild(step); nav.appendChild(prev); nav.appendChild(next);
  host.appendChild(nav);
  var cur = 0;
  function show(i) {
    cur = Math.max(0, Math.min(i, cards.length - 1));
    cards.forEach(function (c, k) { c.hidden = k !== cur; });
    step.textContent = ar(cur + 1) + ' من ' + ar(cards.length);
    prev.disabled = cur === 0;
    next.disabled = cur === cards.length - 1;
  }
  prev.addEventListener('click', function () { show(cur - 1); });
  next.addEventListener('click', function () { show(cur + 1); });
  cards.forEach(function (c, k) {
    c.addEventListener('exwin', function () { setTimeout(function () { if (k < cards.length - 1) show(k + 1); }, 1100); });
  });
  show(0);
}

/* ---------- real word progress: words an exercise covers ---------- */
var WORD_IX = {};
function normW(w) { return w.replace(/…/g, '').replace(/\s+/g, ' ').trim(); }
WORDS.forEach(function (w, i) { WORD_IX[normW(w[0]).toLowerCase()] = i; });
function wordsInEx(ex) {
  var t = [];
  ['q', 'say'].forEach(function (k) { if (ex[k]) t.push(String(ex[k])); });
  ['opts', 'parts', 'words', 'answer'].forEach(function (k) { if (ex[k]) t = t.concat(ex[k]); });
  if (ex.pairs) ex.pairs.forEach(function (p) { t = t.concat(p); });
  var blob = ' ' + t.join(' ') + ' ';
  var out = [];
  for (var key in WORD_IX) {
    var re = new RegExp('(^|[^A-Za-zÄÖÜäöüß])' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^A-Za-zÄÖÜäöüß])', 'i');
    if (re.test(blob)) out.push(WORD_IX[key]);
  }
  return out;
}
function wordState(i) {
  if (st.wok && st.wok[i]) return 'done';
  if ((st.wplay || [])[i]) return 'ing';
  return 'new';
}
function paintAllWords() {
  var rows = document.querySelectorAll('#studyList .wrow');
  for (var i = 0; i < rows.length; i++) paintWst(rows[i], +rows[i].getAttribute('data-i'));
}

/* ---------- word cards: picture + German + Arabic ---------- */
function iconSVG(w) {
  var src = ART_WORDS[w];
  if (!src) return '';
  return '<img class="wico" src="' + src + '" alt="" width="220" height="220" loading="lazy" decoding="async">';
}
function wordCard(w, i) {
  var c = document.createElement('div');
  c.className = 'wrow';
  var spoken = w[3] || w[0].replace(/…/g, '');
  c.setAttribute('data-say', spoken);
  c.setAttribute('data-i', i);
  c.innerHTML =
    '<span class="wst">جديد</span>' +
    '<span class="wtx"><b class="de">' + artify(w[0]) + '</b><i>' + w[1] + '</i></span>' +
    '<span class="wthumb">' + iconSVG(w[0]) + '</span>' +
    '<span class="wbtns"><button class="wplay" aria-label="اسمع">🔊</button>' +
    '<button class="wslow" aria-label="ببطء">بطيء</button></span>';
  function plays() { st.wplay = st.wplay || []; st.wplay[i] = (st.wplay[i] || 0) + 1; save(); paintWst(c, i); }
  c.addEventListener('click', function (e) {
    if (e.target.closest('.wslow')) { say(spoken, null, .5); st.words++; save(); plays(); return; }
    if (e.target.closest('.wplay')) { say(spoken); st.words++; save(); plays(); return; }
    say(spoken); st.words++; save(); plays();
    showSheet(w[0], w[1]);
  });
  paintWst(c, i);
  return c;
}
function paintWst(c, i) {
  var p = c.querySelector('.wst'); if (!p) return;
  var s2 = wordState(i);
  p.textContent = s2 === 'done' ? 'اتعلمت' : (s2 === 'ing' ? 'بتتعلم' : 'جديد');
  p.setAttribute('data-state', s2);
  c.setAttribute('data-state', s2);
}
function fillWords() {
  var host = $('studyList'); if (!host) return;
  host.innerHTML = '';
  var head = document.createElement('div');
  head.className = 'whead';
  head.innerHTML = '<div class="whead-t"><b>كلمات الدرس</b><span class="count">' + ar(WORDS.length) + ' كلمة</span></div>' +
    '<p class="whead-p">دوس تسمع الكلمة. ولو حلّيت تمرين فيها صح، تتحسب اتعلمت.</p>' +
    '<div class="wfilter">' +
    '<button class="wchip on" data-f="all">الكل</button>' +
    '<button class="wchip" data-f="new">جديد</button>' +
    '<button class="wchip" data-f="ing">بتتعلم</button>' +
    '<button class="wchip" data-f="done">اتعلمت</button></div>';
  host.appendChild(head);
  var list = document.createElement('div'); list.className = 'wlist'; host.appendChild(list);
  WORDS.forEach(function (w, i) { list.appendChild(wordCard(w, i)); });
  head.querySelectorAll('.wchip').forEach(function (b) {
    b.addEventListener('click', function () {
      head.querySelectorAll('.wchip').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      var f = b.getAttribute('data-f');
      list.querySelectorAll('.wrow').forEach(function (r) {
        r.hidden = !(f === 'all' || r.getAttribute('data-state') === f);
      });
    });
  });
  var cbox = document.createElement('div');
  cbox.className = 'flags'; cbox.id = 'flags';
  host.appendChild(cbox);
  COUNTRIES.forEach(function (c) {
    var d = document.createElement('button');
    d.className = 'flag'; d.style.background = c[3];
    d.innerHTML = (c[4] ? '<em>+</em>' : '') + '<span>' + c[0] + '</span>';
    d.addEventListener('click', function () {
      say('Ich komme aus ' + c[0].replace(/^die /, 'der ') + '.');
      st.words++; save();
      showSheet(c[0], c[1] + ' — ' + c[2]);
    });
    cbox.appendChild(d);
  });
}

/* ---------- sheet ---------- */
function showSheet(w, a) {
  var rec = null;
  for (var i = 0; i < WORDS.length; i++) { if (WORDS[i][0] === w) { rec = WORDS[i]; break; } }
  var k = $('shK'); if (k) { k.textContent = rec ? rec[2] : ''; k.hidden = !rec; }
  $('shW').textContent = w;
  $('shA').textContent = a;
  var s = $('shS');
  if (s) { if (rec && rec[3]) { s.textContent = rec[3]; s.hidden = false; } else { s.textContent = ''; s.hidden = true; } }
  $('sheet').classList.add('on');
}
function wireSheet() {
  var pl = $('shPlay'), sl = $('shSlow'), pr = $('shPrac'), bg = $('sheet');
  if (pl) pl.onclick = function () { say($('shW').textContent); };
  if (sl) sl.onclick = function () { say($('shW').textContent, null, .5); };
  if (pr) pr.onclick = function () { hideSheet(); var e = $('ex-w'); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  if (bg) bg.addEventListener('click', function (e) { if (e.target === bg) hideSheet(); });
}
function hideSheet() { $('sheet').classList.remove('on'); }

/* ---------- sentences ---------- */
function fillSent() {
  var host = $('sentList'); if (!host) return;
  host.innerHTML = '';
  SENT.forEach(function (s) {
    var c = document.createElement('div');
    c.className = 'card tap';
    c.innerHTML = '<div class="w"><b class="de" dir="ltr">' + s[0] + '</b><span>' + s[1] + '</span></div>' +
      '<div class="slowwrap"><div class="spk">🔊</div><div class="spk slow">بطيء</div></div>';
    c.addEventListener('click', function () { say(s[0]); st.sent++; save(); });
    c.querySelector('.slow').addEventListener('click', function (e) { e.stopPropagation(); say(s[0], null, .5); st.sent++; save(); });
    host.appendChild(c);
  });
}

/* ---------- dialogue ---------- */
var DLG = ['Guten Tag! Ich heiße Sara.', 'Hallo Sara! Ich bin Isaac. Ich komme aus Ägypten. Und du?', 'Ich komme aus Deutschland. Ich spreche Deutsch und Englisch.'];
function fillDlg() {
  var box = $('dlg'); if (!box) return;
  box.innerHTML = '';
  DLG.forEach(function (line, li) {
    var p = document.createElement('p');
    p.style.margin = li ? '10px 0 0' : '0';
    line.split(' ').forEach(function (tok) {
      var clean = tok.replace(/[!?.,]/g, '');
      var w = document.createElement('w'); w.textContent = tok;
      w.addEventListener('click', function () { say(clean); st.words++; save(); showSheet(clean, DICT[clean] || '—'); });
      p.appendChild(w); p.appendChild(document.createTextNode(' '));
    });
    box.appendChild(p);
  });
  var pd = $('playDlg');
  if (pd) pd.addEventListener('click', function () {
    say(DLG[0]); setTimeout(function () { say(DLG[1]); }, 2600); setTimeout(function () { say(DLG[2]); }, 6200);
  });
}

/* ---------- grammar ---------- */
function fillGram() {
  var host = $('gramList'); if (!host) return;
  host.innerHTML = '';
  GRAM.forEach(function (g) {
    var c = document.createElement('div');
    c.className = 'card';
    var rows = g.rows.map(function (r) {
      return '<tr>' + r.map(function (cell, ci) {
        var latin = /[A-Za-zÄÖÜäöüß]/.test(cell);
        return '<td' + (ci === 0 ? ' class="rk"' : '') + '>' +
          (latin ? '<span class="de" dir="ltr">' + cell + '</span>' : cell) + '</td>';
      }).join('') + '</tr>';
    }).join('');
    c.innerHTML = '<b>' + g.t + '</b><p class="note" style="margin:6px 0 10px">' + g.b + '</p>' +
      '<table class="gtable">' + rows + '</table>' +
      '<p class="note" style="margin:10px 0 0">' + g.note + '</p>';
    host.appendChild(c);
  });
}

/* ---------- pronunciation ---------- */
var MODEL = 'Ich komme aus Ägypten.';
var rec = null, chunks = [], recUrl = null;
function wireRec() {
  var pm = $('playModel');
  if (pm) pm.addEventListener('click', function () { say(MODEL); st.sent++; save(); });
  var rb = $('recBtn');
  if (rb) rb.addEventListener('click', function () {
    var btn = this, state = $('recState');
    if (rec && rec.state === 'recording') { rec.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { state.textContent = 'المتصفح ده مش بيسجل صوت. جرّب Chrome أو Safari.'; return; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      chunks = []; rec = new MediaRecorder(stream);
      rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
      rec.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        var blob = new Blob(chunks, { type: 'audio/webm' });
        recUrl = URL.createObjectURL(blob);
        state.textContent = '✓ التسجيل جاهز — دوس «اسمع الاتنين».';
        btn.textContent = '🎙️ سجّل تاني';
        $('cmpBtn').disabled = false;
        st.rec++; save();
      };
      rec.start();
      btn.textContent = '⏹️ وقّف التسجيل';
      state.innerHTML = '<span class="dot" style="display:inline-block;vertical-align:middle"></span> بيتسجل…';
    }).catch(function () { state.textContent = 'الميكروفون مقفول. افتح صلاحية المايك من إعدادات المتصفح وجرّب تاني.'; });
  });
  var cb = $('cmpBtn');
  if (cb) cb.addEventListener('click', function () { if (!recUrl) return; say(MODEL, function () { new Audio(recUrl).play(); }); });
}

/* ---------- alphabet ---------- */
var LETTERS = 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Ä Ö Ü ß'.split(' ');
var spelled = '';
function wireLetters() {
  var box = $('letters'); if (!box) return;
  LETTERS.forEach(function (L) {
    var b = document.createElement('button'); b.textContent = L;
    b.addEventListener('click', function () { spelled += L.toLowerCase(); $('spelled').textContent = spelled; say(L); });
    box.appendChild(b);
  });
  $('clearName').addEventListener('click', function () { spelled = ''; $('spelled').textContent = ''; });
  $('sayName').addEventListener('click', function () {
    if (!spelled) { say('Wie schreibt man das?'); return; }
    say(spelled.split('').join(', '));
  });
}

/* ---------- tabs + progress ---------- */
var TABS = ['w', 's', 'g'], NAMES = { w: 'كلمات الدرس', s: 'الجمل', g: 'القواعد' };
function paintProgress() {
  var total = EX.w.length + EX.s.length + EX.g.length;
  var got = (st.done.w || []).length + (st.done.s || []).length + (st.done.g || []).length;
  var pc = total ? Math.round(got / total * 100) : 0;
  var pr = $('prog'); if (pr) pr.style.width = pc + '%';
  var sp = $('step'); if (sp) sp.textContent = ar(got) + ' من ' + ar(total);
}
function setTab(k) {
  TABS.forEach(function (t) {
    var b = document.querySelector('.tab[data-tab="' + t + '"]');
    var p = $('pane-' + t);
    if (b) b.classList.toggle('on', t === k);
    if (p) p.classList.toggle('on', t === k);
  });
  var nb = $('nextTab');
  if (nb) {
    var i = TABS.indexOf(k);
    nb.textContent = i < TABS.length - 1 ? 'التالي: ' + NAMES[TABS[i + 1]] : 'رجعت لأول تاب: كلمات الدرس';
    nb.onclick = function () { setTab(TABS[(i + 1) % TABS.length]); window.scrollTo(0, 0); };
  }
  if (!BOOTING) { try { history.replaceState(null, '', '#lektion-1/' + k); } catch (e) { } }
  window.scrollTo(0, 0);
}
var HASH_TAB = ((location.hash || '').match(/lektion-1\/(w|s|g)/) || [])[1] || null;
window.go = function (k) {
  if (HASH_TAB) { setTab(HASH_TAB); return; }
  setTab(typeof k === 'number' ? TABS[k] || 'w' : (k || 'w'));
};
window.paintChips = function () { };
window.buildStats = function () { paintProgress(); };
window.renderVocab = function () { paintProgress(); };

/* ---------- boot ---------- */
(function () {
  var sc = $('scene');
  if (sc) {
    sc.innerHTML = sceneSVG();
    sc.addEventListener('click', function (e) {
      var h = e.target.closest ? e.target.closest('.hot') : null;
      if (!h) return;
      var s = h.getAttribute('data-say');
      if (!s) return;
      say(s); st.words++; save();
      h.classList.add('tap');
      setTimeout(function () { h.classList.remove('tap'); }, 320);
    });
  }
  fillWords(); fillSent(); fillDlg(); fillGram(); wireRec(); wireLetters(); wireSheet();
  renderEx('w'); renderEx('s'); renderEx('g');
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () { setTab(b.dataset.tab); });
  });
  var ps = $('playStudy');
  if (ps) ps.addEventListener('click', function () { playList(ps, '#studyList'); });
  var m = (location.hash || '').match(/lektion-1\/(w|s|g)/);
  setTab(m ? m[1] : 'w');
  paintProgress();
  BOOTING = false;
})();

/* ---------- listen-through ---------- */
var PA = { on: false, stop: false, timer: null };
function paintPlay(btn, on) { if (btn) btn.textContent = on ? '⏹️ وقّف' : '▶️ اسمع كلمات الدرس كلها'; }
function stopPlay(btn) {
  PA.on = false; PA.stop = true; clearTimeout(PA.timer);
  try { speechSynthesis.cancel(); } catch (e) { }
  document.querySelectorAll('.wcard.on').forEach(function (c) { c.classList.remove('on'); });
  paintPlay(btn, false);
}
function playList(btn, sel) {
  if (PA.on) { stopPlay(btn); return; }
  var cards = [].slice.call(document.querySelectorAll(sel + ' .wcard'));
  if (!cards.length) return;
  PA.on = true; PA.stop = false; paintPlay(btn, true);
  var i = 0;
  function next() {
    if (PA.stop || i >= cards.length) { stopPlay(btn); return; }
    var c = cards[i];
    c.classList.add('on');
    try { c.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { }
    var fin = false;
    function adv() { if (fin) return; fin = true; clearTimeout(PA.timer); c.classList.remove('on'); i++; PA.timer = setTimeout(next, 400); }
    say(c.getAttribute('data-say') || '', adv);
    PA.timer = setTimeout(adv, 4500);
  }
  next();
}
