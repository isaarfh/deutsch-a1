/* ===== lesson 1 engine ===== */
var AR = '٠١٢٣٤٥٦٧٨٩';
function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
var TOTAL = 14, cur = 0;
var st = { words: 0, sent: 0, rec: 0 };
try { var s0 = JSON.parse(localStorage.getItem('m1') || '{}'); st = { words: s0.words || 0, sent: s0.sent || 0, rec: s0.rec || 0 }; } catch (e) { }
function save() { try { localStorage.setItem('m1', JSON.stringify(st)); } catch (e) { } }

/* ---------- speech ---------- */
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

/* ---------- navigation ---------- */
function go(n) {
  document.querySelectorAll('.scr').forEach(function (x) { x.classList.remove('on'); });
  var el = document.querySelector('.scr[data-i="' + n + '"]');
  if (el) { el.classList.add('on'); cur = n; window.scrollTo(0, 0); }
  var p = document.getElementById('prog');
  if (p) p.style.width = ((n + 1) / TOTAL * 100) + '%';
  var s = document.getElementById('step');
  if (s) s.textContent = ar(n + 1) + ' من ' + ar(TOTAL);
  if (n === TOTAL - 1) buildStats();
}

/* ---------- audio cards ---------- */
document.querySelectorAll('[data-say]').forEach(function (c) {
  c.addEventListener('click', function () {
    say(c.getAttribute('data-say'));
    st.words++; save();
    var k = c.querySelector('.spk');
    if (k) { k.textContent = '🔉'; setTimeout(function () { k.textContent = '🔊'; }, 700); }
  });
});

/* ---------- task engine ---------- */
var TASKS = {
  q1: { next: 1, label: 'التالي', items: [
    { q: '«Guten Tag» معناها إيه؟', opts: ['نهارك سعيد', 'تصبح على خير', 'إلى اللقاء'], a: 0, hint: 'Guten Tag بنقولها بالنهار، مش بالليل.' }] },
  q2: { next: 2, label: 'التالي', items: [
    { q: 'الساعة ٨ الصبح، تقول إيه؟', opts: ['Guten Morgen', 'Guten Abend', 'Tschüss'], a: 0, hint: 'الصبح = Morgen، وAbend = مساء.' }] },
  q3: { next: 3, label: 'التالي', items: [
    { q: 'كمّل: Ich ___ Sara.', opts: ['heiße', 'heißt', 'heißen'], a: 0, hint: 'مع ich بنقول heiße، ومع du بنقول heißt.' }] },
  q4: { next: 5, label: 'التالي', items: [
    { q: 'بتكلم مديرك في الشغل، تسأله عن اسمه إزاي؟', opts: ['Wie heißen Sie?', 'Wie heißt du?', 'Wie heiße ich?'], a: 0, hint: 'مع الرسمي بنستخدم Sie: Wie heißen Sie?' }] },
  q5: { next: 6, label: 'التالي', items: [
    { q: 'إنت من مصر. قولها صح:', opts: ['Ich komme aus Ägypten.', 'Ich komme aus der Ägypten.', 'Ich komme von Ägypten.'], a: 0, hint: 'البلد من غير أداة: aus Ägypten. أداة der بتيجي مع المؤنث بس زي aus der Türkei.' }] },
  q6: { next: 8, label: 'التالي', items: [
    { q: '«Woher kommst du?» يعني إيه؟', opts: ['إنت منين؟', 'إنت اسمك إيه؟', 'إنت ساكن فين؟'], a: 0, hint: 'Woher = منين، وWo = فين.' }] },
  q7: { next: 9, label: 'التالي', items: [
    { q: 'سارة منين؟', opts: ['ألمانيا', 'مصر', 'سويسرا'], a: 0, hint: 'قالت: Ich komme aus Deutschland.' }] },
  q8: { next: 10, label: 'التالي', items: [
    { q: 'حرف r في «komme» بيتنطق؟', opts: ['مش بيتنطق خالص', 'r عادية', 'غين'], a: 0, hint: 'komme = كومِه، الr مش مسموعة.' }] },
  q9: { next: 11, label: 'التالي', items: [
    { q: 'حرف Ä بيتنطق إزاي؟', opts: ['إيه', 'آ', 'أُو'], a: 0, hint: 'Ä = إيه، Ö = أُو، Ü = إيو.' }] },
  q10: { next: 12, label: 'شوف نتيجتك', items: [
    { q: '«مساء الخير» بالألماني؟', opts: ['Guten Abend', 'Guten Morgen', 'Guten Tag'], a: 0, hint: 'Abend = مساء.' },
    { q: 'كمّل: Ich ___ aus Ägypten.', opts: ['komme', 'kommst', 'kommen'], a: 0, hint: 'مع ich: komme.' },
    { q: 'عايز تسأل صاحبك عن اسمه:', opts: ['Wie heißt du?', 'Wie heißen Sie?', 'Wie heiße ich?'], a: 0, hint: 'مع صاحبك: du → heißt.' },
    { q: '«Tschüss» معناها؟', opts: ['سلام', 'صباح الخير', 'شكراً'], a: 0, hint: 'Tschüss = سلام بين الأصحاب.' }] }
};

function buildTask(host) {
  var key = host.getAttribute('data-task');
  var t = TASKS[key]; if (!t) return;
  var i = 0;
  function paint() {
    var item = t.items[i];
    host.innerHTML = '';
    var q = document.createElement('p');
    q.className = 'q'; q.textContent = item.q;
    host.appendChild(q);
    var list = document.createElement('div');
    list.className = 'optlist';
    var fb = document.createElement('div'); fb.className = 'fb';
    var nx = document.createElement('button');
    nx.className = 'btn'; nx.hidden = true;
    nx.textContent = (i < t.items.length - 1) ? 'السؤال اللي بعده' : t.label;
    var answered = false;
    var order = item.opts.map(function (o, oi) { return oi; });
    for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var tp = order[k]; order[k] = order[j]; order[j] = tp; }
    order.forEach(function (oi) {
      var o = item.opts[oi];
      var b = document.createElement('button');
      b.className = 'opt de'; b.textContent = o;
      b.addEventListener('click', function () {
        if (answered) return;
        if (oi === item.a) {
          answered = true;
          b.classList.add('ok');
          fb.className = 'fb ok'; fb.textContent = '✓ صح';
          st.sent++; save();
          say(item.opts[item.a]);
          nx.hidden = false;
        } else {
          b.classList.add('bad');
          fb.className = 'fb bad';
          fb.innerHTML = 'مش دي. ' + item.hint + ' <b>جرّب تاني.</b>';
          setTimeout(function () { b.classList.remove('bad'); }, 1200);
        }
      });
      list.appendChild(b);
    });
    nx.addEventListener('click', function () {
      if (i < t.items.length - 1) { i++; paint(); window.scrollTo(0, 0); }
      else { go(t.next); }
    });
    host.appendChild(list); host.appendChild(fb); host.appendChild(nx);
  }
  paint();
}
document.querySelectorAll('.task').forEach(buildTask);

/* ---------- word ordering ---------- */
function makeBlocks(cfg) {
  var ans = document.getElementById(cfg.ans), pool = document.getElementById(cfg.pool), fb = document.getElementById(cfg.fb);
  if (!ans || !pool) return;
  cfg.items.forEach(function (w) {
    var b = document.createElement('div'); b.className = 'blk'; b.textContent = w;
    b.addEventListener('click', function () {
      if (b.parentNode !== pool) return;
      var c = document.createElement('div'); c.className = 'blk'; c.textContent = w;
      c.addEventListener('click', function () { c.remove(); b.style.visibility = 'visible'; });
      ans.appendChild(c); b.style.visibility = 'hidden';
    });
    pool.appendChild(b);
  });
  cfg.check.addEventListener('click', function () {
    var got = [].map.call(ans.querySelectorAll('.blk'), function (x) { return x.textContent; });
    if (got.join(' ') === cfg.target.join(' ')) {
      fb.className = 'fb ok'; fb.textContent = '✓ صح! ' + cfg.target.join(' ');
      say(cfg.target.join(' ')); st.sent++; save();
      if (cfg.nx) { var nb = document.getElementById(cfg.nx); if (nb) nb.hidden = false; }
    } else {
      fb.className = 'fb bad';
      fb.textContent = 'لسه مش مظبوطة. ' + cfg.hint + ' جرّب تاني.';
    }
  });
}
makeBlocks({ ans: 'ans2', pool: 'pool2', fb: 'fb2', target: ['Wie', 'heißt', 'du?'], items: ['heißt', 'du?', 'Wie'], hint: 'السؤال يبدأ بكلمة Wie.', check: document.getElementById('chk2'), nx: 'nx2' });
makeBlocks({ ans: 'ans', pool: 'pool', fb: 'fb5', target: ['Ich', 'komme', 'aus', 'Ägypten.'], items: ['komme', 'Ägypten.', 'Ich', 'aus'], hint: 'الفعل komme بيجي بعد Ich على طول.', check: document.getElementById('chk5'), nx: 'nx5' });

/* ---------- flags ---------- */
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
(function () {
  var box = document.getElementById('flags'); if (!box) return;
  COUNTRIES.forEach(function (c) {
    var d = document.createElement('div');
    d.className = 'flag'; d.style.background = c[3];
    if (c[4]) d.innerHTML = '<em style="position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-size:34px;font-weight:700;font-style:normal">+</em>';
    d.innerHTML += '<span>' + c[0] + '</span>';
    d.addEventListener('click', function () {
      say('Ich komme aus ' + c[0].replace(/^die /, 'der ') + '.');
      st.words++; save();
      showSheet(c[0], c[1] + ' — ' + c[2]);
    });
    box.appendChild(d);
  });
})();

/* ---------- sheet ---------- */
function showSheet(w, a) {
  document.getElementById('shW').textContent = w;
  document.getElementById('shA').textContent = a;
  document.getElementById('sheet').classList.add('on');
}
function hideSheet() { document.getElementById('sheet').classList.remove('on'); }

/* ---------- dialogue ---------- */
var DICT = { Guten: 'تحية', Tag: 'يوم', Ich: 'أنا', heiße: 'أُسمّى', Sara: 'اسم', Hallo: 'أهلاً', bin: 'أكون', Isaac: 'اسم',
  komme: 'أجي / أنا من', aus: 'من (بلد)', Ägypten: 'مصر', Und: 'و', du: 'أنت', Deutschland: 'ألمانيا',
  spreche: 'أتكلم', Deutsch: 'الألمانية', und: 'و', Englisch: 'الإنجليزية' };
(function () {
  var box = document.getElementById('dlg'); if (!box) return;
  var lines = ['Guten Tag! Ich heiße Sara.', 'Hallo Sara! Ich bin Isaac. Ich komme aus Ägypten. Und du?', 'Ich komme aus Deutschland. Ich spreche Deutsch und Englisch.'];
  lines.forEach(function (line, li) {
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
})();

/* ---------- pronunciation ---------- */
var MODEL = 'Ich komme aus Ägypten.';
var rec = null, chunks = [], recUrl = null;
var pm = document.getElementById('playModel');
if (pm) pm.addEventListener('click', function () { say(MODEL); st.sent++; save(); });
var rb = document.getElementById('recBtn');
if (rb) rb.addEventListener('click', function () {
  var btn = this, state = document.getElementById('recState');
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
      document.getElementById('cmpBtn').disabled = false;
      st.rec++; save();
    };
    rec.start();
    btn.textContent = '⏹️ وقّف التسجيل';
    state.innerHTML = '<span class="dot" style="display:inline-block;vertical-align:middle"></span> بيتسجل…';
  }).catch(function () { state.textContent = 'الميكروفون مقفول. افتح صلاحية المايك من إعدادات المتصفح وجرّب تاني.'; });
});
var cb = document.getElementById('cmpBtn');
if (cb) cb.addEventListener('click', function () { if (!recUrl) return; say(MODEL, function () { new Audio(recUrl).play(); }); });

/* ---------- alphabet ---------- */
var LETTERS = 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Ä Ö Ü ß'.split(' ');
var spelled = '';
(function () {
  var box = document.getElementById('letters'); if (!box) return;
  LETTERS.forEach(function (L) {
    var b = document.createElement('button'); b.textContent = L;
    b.addEventListener('click', function () { spelled += L.toLowerCase(); document.getElementById('spelled').textContent = spelled; say(L); });
    box.appendChild(b);
  });
  document.getElementById('clearName').addEventListener('click', function () { spelled = ''; document.getElementById('spelled').textContent = ''; });
  document.getElementById('sayName').addEventListener('click', function () {
    if (!spelled) { say('Wie schreibt man das?'); return; }
    say(spelled.split('').join(', '));
  });
})();

/* ---------- summary ---------- */
function buildStats() {
  document.getElementById('sWords').textContent = ar(st.words);
  document.getElementById('sSent').textContent = ar(st.sent);
  document.getElementById('sRec').textContent = ar(st.rec);
}
var sa = document.getElementById('sayAll');
if (sa) sa.addEventListener('click', function () {
  say('Guten Tag! Ich heiße …');
  setTimeout(function () { say('Wie heißt du?'); }, 2200);
  setTimeout(function () { say('Ich komme aus Ägypten.'); }, 4200);
});


/* ---------- vocabulary ---------- */
var VOCAB = [
  ['Guten Tag','نهارك سعيد',0],
  ['Guten Morgen','صباح الخير',0],
  ['Guten Abend','مساء الخير',0],
  ['Tschüss','سلام (بين الأصحاب)',0],
  ['Hallo','أهلاً',0],
  ['Ich heiße …','أنا اسمي …',1],
  ['Wie heißt du?','إنت اسمك إيه؟',1],
  ['Wie heißen Sie?','حضرتك اسمك إيه؟ (رسمي)',1],
  ['Woher kommst du?','إنت منين؟',2],
  ['Ich komme aus …','أنا من …',2],
  ['kommen','أجي / أنا من',2],
  ['aus','من (بلد)',2],
  ['Ägypten','مصر',2],
  ['Deutschland','ألمانيا',2]
];
/* der / die / das get their article colour wherever a noun shows */
function artify(s) {
  return String(s).replace(/^(der|die|das)\s+/i, function (m, a) {
    return '<span class="art ' + a.toLowerCase() + '">' + a + '</span> ';
  });
}
function wordCard(w) {
  var c = document.createElement('div');
  c.className = 'wcard';
  var spoken = w[0].replace(/…/g, '');
  c.setAttribute('data-say', spoken);
  c.innerHTML = '<div class="tx"><div class="de">' + artify(w[0]) + '</div><div class="ar">' + w[1] + '</div></div>' +
    '<div class="slowwrap"><div class="spk">🔊</div><div class="spk slow" role="button" aria-label="ببطء">بطيء</div></div>';
  c.addEventListener('click', function () {
    say(spoken);
    st.words++; save();
    var k = c.querySelector('.spk'); k.textContent = '🔉';
    setTimeout(function () { k.textContent = '🔊'; }, 700);
  });
  c.querySelector('.slow').addEventListener('click', function (e) {
    e.stopPropagation();
    say(spoken, null, .5);
    st.words++; save();
  });
  return c;
}
var ARTKEY = '<div class="artkey"><b class="art der">der</b><b class="art die">die</b><b class="art das">das</b><span>كل اسم ألماني معاه أداته، ولون الأداه بيفضل في دماغك</span></div>';
function fillList(host) {
  if (!host) return;
  if (host.id === 'vocabList' && !host.parentNode.querySelector('.artkey')) {
    host.parentNode.insertBefore(document.createRange().createContextualFragment(ARTKEY), host);
  }
  var names = ['التحيات', 'تعرّف بنفسك', 'إنت منين؟'];
  host.innerHTML = '';
  [0, 1, 2].forEach(function (g) {
    var h = document.createElement('h3');
    h.textContent = names[g];
    h.style.margin = '16px 0 6px';
    host.appendChild(h);
    var box = document.createElement('div');
    box.className = 'wlist';
    VOCAB.filter(function (w) { return w[2] === g; }).forEach(function (w) { box.appendChild(wordCard(w)); });
    host.appendChild(box);
  });
}
window.renderVocab = function () { fillList(document.getElementById('vocabList')); };

/* ---------- listen through ---------- */
var PA = { on: false, stop: false, timer: null };
function paintPlay(btn, on) { if (btn) btn.textContent = on ? '⏹️ وقّف' : '▶️ اسمع الدرس'; }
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
    var done = false;
    function adv() {
      if (done) return; done = true; clearTimeout(PA.timer);
      c.classList.remove('on'); i++;
      PA.timer = setTimeout(next, 420);
    }
    say(c.getAttribute('data-say') || '', adv);
    PA.timer = setTimeout(adv, 4500);
  }
  next();
}
var ps = document.getElementById('playStudy');
if (ps) ps.addEventListener('click', function () { playList(ps, '#studyList'); });
var pv = document.getElementById('playVocab');
if (pv) pv.addEventListener('click', function () { playList(pv, '#vocabList'); });
fillList(document.getElementById('studyList'));
fillList(document.getElementById('vocabList'));

/* ---------- boot ---------- */
var WORDS = ['Guten Tag','Guten Morgen','Guten Abend','Tschüss','Hallo','heiße','heißt','du','Sie','komme','aus','Woher',
  'Deutschland','Ägypten','Österreich','die Schweiz','Spanien','Italien','Frankreich','Polen','spreche','Deutsch','Englisch'];
(function () {
  var m = (location.hash || '').match(/lektion-\d+\/(\d+)/);
  var saved = 0;
  try { saved = parseInt(localStorage.getItem('m1scr') || '0', 10) || 0; } catch (e) { }
  go(m ? Math.min(+m[1], TOTAL - 1) : Math.min(saved, TOTAL - 1));
})();
