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
  { t: '<span class="de" dir="ltr">du</span> ولا <span class="de" dir="ltr">Sie</span>؟', b: 'du للصاحب والعيلة، Sie للرسمي والغريب.', rows: [['مع صاحبك', 'Wie heißt du?', 'Woher kommst du?'], ['مع المدير', 'Wie heißen Sie?', 'Woher kommen Sie?']], note: 'Sie الرسمي دايمًا بحرف كبير، والفعل معاه زي هما.' },
  { t: 'السؤال: <span class="de" dir="ltr">Wie</span> و<span class="de" dir="ltr">Woher</span>', b: 'أداة السؤال بتيجي الأول، والفعل بعدها على طول.', rows: [['Wie', 'heißt du?', 'إنت اسمك إيه؟'], ['Woher', 'kommst du?', 'إنت منين؟']], note: 'لاحظ: du kommst ← Woher kommst du؟ الفعل بينزل قبل الفاعل.' },
  { t: '<span class="de" dir="ltr">aus</span> + البلد', b: 'البلد بتيجي بعد aus من غير أداة، إلا المؤنث.', rows: [['aus Ägypten', 'مصر', 'من غير أداة'], ['aus Deutschland', 'ألمانيا', 'من غير أداة'], ['aus der Schweiz', 'سويسرا', 'مؤنث ← der']], note: 'سويسرا بس اللي بتاخد der، لأنها die Schweiz.' }
];

/* ---------- one drawn scene for the lesson ---------- */
function sceneSVG() {
  var T = ' font-family="Jakarta,Cairo,sans-serif" direction="ltr"';
  return '' +
  '<svg viewBox="0 0 360 430" role="img" aria-label="اتنين بيتقابلوا قدام كافيه في شارع في برلين بالليل">' +
  '<defs>' +
    '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1030"/><stop offset=".6" stop-color="#151B40"/><stop offset="1" stop-color="#241A44"/></linearGradient>' +
    '<linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE2AE"/><stop offset="1" stop-color="#F59E0B"/></linearGradient>' +
    '<linearGradient id="cafe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD79A"/><stop offset=".65" stop-color="#F0A93C"/><stop offset="1" stop-color="#B4620E"/></linearGradient>' +
    '<linearGradient id="coat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F7FB"/><stop offset="1" stop-color="#C3D1E2"/></linearGradient>' +
    '<linearGradient id="dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#28425F"/><stop offset="1" stop-color="#16273C"/></linearGradient>' +
    '<radialGradient id="glow"><stop offset="0" stop-color="#F59E0B" stop-opacity=".5"/><stop offset="1" stop-color="#F59E0B" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="warm"><stop offset="0" stop-color="#FFCE7A" stop-opacity=".45"/><stop offset="1" stop-color="#FFCE7A" stop-opacity="0"/></radialGradient>' +
  '</defs>' +
  '<rect width="360" height="430" fill="url(#sky)"/>' +
  '<g fill="#FFFFFF" opacity=".45"><circle cx="34" cy="40" r="1.5"/><circle cx="88" cy="22" r="1.2"/><circle cx="132" cy="54" r="1.4"/><circle cx="196" cy="28" r="1.1"/><circle cx="250" cy="48" r="1.3"/><circle cx="330" cy="24" r="1.2"/><circle cx="318" cy="96" r="1"/></g>' +
  /* skyline */
  '<g fill="#0B1229"><rect x="0" y="150" width="74" height="200"/><rect x="60" y="188" width="56" height="162"/><rect x="258" y="168" width="102" height="182"/><rect x="236" y="200" width="30" height="150"/></g>' +
  '<g fill="url(#win)" opacity=".85"><rect x="12" y="170" width="16" height="22" rx="2"/><rect x="38" y="170" width="16" height="22" rx="2" opacity=".55"/><rect x="12" y="208" width="16" height="22" rx="2" opacity=".45"/><rect x="38" y="208" width="16" height="22" rx="2"/><rect x="272" y="188" width="18" height="24" rx="2" opacity=".7"/><rect x="300" y="188" width="18" height="24" rx="2"/><rect x="328" y="188" width="18" height="24" rx="2" opacity=".5"/><rect x="272" y="230" width="18" height="24" rx="2"/><rect x="328" y="230" width="18" height="24" rx="2" opacity=".6"/></g>' +
  /* moon */
  '<g class="hot" data-say="Guten Abend" data-label="Guten Abend">' +
    '<circle cx="298" cy="78" r="48" fill="url(#glow)"/>' +
    '<path d="M310 58a22 22 0 1 0 0 40 28 28 0 0 1 0-40z" fill="#FFE9C0"/>' +
    '<rect x="264" y="40" width="70" height="80" fill="transparent"/>' +
  '</g>' +
  /* cafe storefront */
  '<g><rect x="0" y="228" width="132" height="132" fill="#1A1B3A"/>' +
    '<rect x="8" y="238" width="116" height="86" rx="6" fill="url(#cafe)"/>' +
    '<rect x="8" y="238" width="116" height="86" rx="6" fill="none" stroke="#0B1229" stroke-width="4"/>' +
    '<path d="M66 238v86" stroke="#0B1229" stroke-width="4"/>' +
    '<ellipse cx="66" cy="330" rx="86" ry="40" fill="url(#warm)"/>' +
    '<rect x="22" y="252" width="30" height="58" rx="3" fill="#7A3F0C" opacity=".35"/>' +
    '<circle cx="52" cy="256" r="9" fill="#3A1D06" opacity=".55"/><rect x="48" y="262" width="9" height="26" rx="4" fill="#3A1D06" opacity=".55"/>' +
    '<circle cx="96" cy="258" r="8" fill="#3A1D06" opacity=".4"/><rect x="92" y="264" width="8" height="22" rx="4" fill="#3A1D06" opacity=".4"/>' +
    '<rect x="20" y="316" width="96" height="6" rx="3" fill="#0B1229" opacity=".5"/>' +
    '<path d="M40 200h56l-6 30H46z" fill="#F59E0B" opacity=".22"/>' +
  '</g>' +
  /* lamp post */
  '<g><circle cx="330" cy="238" r="40" fill="url(#glow)"/><rect x="327" y="238" width="4" height="120" fill="#22305A"/><path d="M321 238h16l-8-12z" fill="#F59E0B"/></g>' +
  /* pavement */
  '<rect x="0" y="360" width="360" height="70" fill="#0C1226"/><rect x="0" y="360" width="360" height="2.5" fill="#26315A"/>' +
  '<ellipse cx="128" cy="366" rx="46" ry="9" fill="#000" opacity=".35"/><ellipse cx="238" cy="366" rx="44" ry="9" fill="#000" opacity=".35"/>' +
  /* Isaac */
  '<g class="hot" data-say="Ich bin Isaac. Ich komme aus Ägypten." data-label="Isaac">' +
    '<path d="M96 366v-84c0-16 12-28 28-28h8c16 0 28 12 28 28v84z" fill="url(#dark)"/>' +
    '<path d="M132 254h8c16 0 28 12 28 28v10l-14-6-22-32z" fill="#0F1B2C"/>' +
    '<path d="M124 254h16v26h-16z" fill="#C98A5E"/>' +
    '<circle cx="132" cy="232" r="26" fill="#C98A5E"/>' +
    '<path d="M106 228c1-18 13-27 26-27s25 9 26 27c-7-11-16-14-26-14s-19 3-26 14z" fill="#20161F"/>' +
    '<path d="M118 248c4 6 9 9 14 9s10-3 14-9c-4 8-9 12-14 12s-10-4-14-12z" fill="#8E5A36" opacity=".55"/>' +
    '<circle cx="123" cy="231" r="2.6" fill="#20161F"/><circle cx="141" cy="231" r="2.6" fill="#20161F"/>' +
    '<path d="M126 241q6 4 12 0" stroke="#20161F" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<path d="M152 290c12 6 22 16 28 24" stroke="#16273C" stroke-width="14" stroke-linecap="round" fill="none"/>' +
    '<rect x="172" y="308" width="12" height="10" rx="4" fill="#0F1B2C" transform="rotate(28 178 313)"/>' +
    '<rect x="88" y="344" width="86" height="70" fill="transparent"/>' +
  '</g>' +
  /* Sara */
  '<g class="hot" data-say="Ich heiße Sara." data-label="Sara">' +
    '<path d="M208 366v-82c0-15 12-27 27-27h8c15 0 27 12 27 27v82z" fill="url(#coat)"/>' +
    '<path d="M243 257h8v24h-8z" fill="#E7B48B"/>' +
    '<circle cx="247" cy="234" r="25" fill="#E7B48B"/>' +
    '<path d="M222 234c0-19 11-29 25-29s25 10 25 29c-4-12-11-16-25-16s-21 4-25 16z" fill="#E9C46A"/>' +
    '<path d="M222 230c-5 18-3 34 4 46l-14-8c-3-16 0-30 10-38z" fill="#E9C46A"/>' +
    '<path d="M272 230c5 18 3 34-4 46l14-8c3-16 0-30-10-38z" fill="#E9C46A"/>' +
    '<circle cx="239" cy="235" r="2.6" fill="#241826"/><circle cx="256" cy="235" r="2.6" fill="#241826"/>' +
    '<path d="M241 245q6 4 12 0" stroke="#241826" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<path d="M228 294c-10 6-18 15-24 22" stroke="#DCE6F2" stroke-width="13" stroke-linecap="round" fill="none"/>' +
    '<rect x="196" y="310" width="12" height="10" rx="4" fill="#B9C8DB" transform="rotate(-28 202 315)"/>' +
    '<path d="M232 262l30 40" stroke="#B9C8DB" stroke-width="6" stroke-linecap="round" opacity=".8"/>' +
    '<rect x="196" y="344" width="90" height="70" fill="transparent"/>' +
  '</g>' +
  /* handshake */
  '<g class="hot" data-say="Guten Tag!" data-label="Guten Tag!">' +
    '<circle cx="188" cy="316" r="30" fill="url(#warm)"/>' +
    '<rect x="178" y="310" width="14" height="11" rx="5" fill="#C98A5E"/>' +
    '<rect x="186" y="312" width="14" height="11" rx="5" fill="#E7B48B"/>' +
    '<path d="M180 312l-3-4M184 311l-2-5" stroke="#C98A5E" stroke-width="2" stroke-linecap="round"/>' +
    '<rect x="166" y="300" width="52" height="34" fill="transparent"/>' +
  '</g>' +
  /* bubbles */
  '<g class="hot" data-say="Guten Tag! Ich heiße Sara." data-label="Guten Tag!">' +
    '<rect x="196" y="140" width="150" height="42" rx="16" fill="#FFFFFF"/>' +
    '<path d="M224 182l-6 16 28-16z" fill="#FFFFFF"/>' +
    '<text x="271" y="167" text-anchor="middle" font-size="17" font-weight="700" fill="#152A45"' + T + '>Guten Tag!</text>' +
  '</g>' +
  '<g class="hot" data-say="Wie heißt du?" data-label="Wie heißt du?">' +
    '<rect x="14" y="126" width="152" height="42" rx="16" fill="#F59E0B"/>' +
    '<path d="M136 168l8 16-28-16z" fill="#F59E0B"/>' +
    '<text x="90" y="153" text-anchor="middle" font-size="16" font-weight="700" fill="#2A1A00"' + T + '>Wie heißt du?</text>' +
  '</g>' +
  /* sign */
  '<g class="hot" data-say="Berlin" data-label="Berlin">' +
    '<rect x="262" y="286" width="86" height="28" rx="7" fill="#F8F9FA"/>' +
    '<text x="305" y="305" text-anchor="middle" font-size="13" font-weight="700" fill="#1E3A5F"' + T + '>BERLIN</text>' +
  '</g>' +
  /* goodbye wave */
  '<g class="hot" data-say="Tschüss!" data-label="Tschüss!">' +
    '<rect x="14" y="372" width="104" height="34" rx="14" fill="#FFFFFF" opacity=".94"/>' +
    '<text x="66" y="394" text-anchor="middle" font-size="15" font-weight="700" fill="#152A45"' + T + '>Tschüss!</text>' +
  '</g>' +
  '</svg>';
}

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

  function win(msg) { fb.className = 'fb ok'; fb.textContent = msg; c.classList.add('ok'); mark(key, i); }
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
    ex.pairs.forEach(function (p, k) {
      var b = document.createElement('button'); b.className = 'mitem'; b.textContent = p[0]; b.setAttribute('dir', 'ltr');
      b.dataset.k = k;
      b.addEventListener('click', function () {
        if (b.classList.contains('ok')) return;
        document.querySelectorAll('.mitem.sel').forEach(function (x) { x.classList.remove('sel'); });
        b.classList.add('sel'); sel = b;
      });
      left.appendChild(b);
    });
    rights.forEach(function (r) {
      var b = document.createElement('button'); b.className = 'mitem'; b.textContent = r[0]; b.dataset.k = r[1];
      b.addEventListener('click', function () {
        if (!sel) { lose('اختار من الشمال الأول.'); return; }
        if (b.classList.contains('ok')) return;
        if (sel.dataset.k === b.dataset.k) {
          sel.classList.remove('sel'); sel.classList.add('ok'); b.classList.add('ok');
          sel = null; solved++;
          fb.className = 'fb ok'; fb.textContent = 'صح ✓ ' + solved + ' من ' + ex.pairs.length;
          if (solved === ex.pairs.length) win('كلهم صح ✓');
        } else { lose('مش دي. جرّب تاني.'); b.classList.add('bad'); setTimeout(function () { b.classList.remove('bad'); }, 700); }
      });
      right.appendChild(b);
    });
    wrap.appendChild(left); wrap.appendChild(right);
    body.appendChild(wrap);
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
  EX[key].forEach(function (ex, i) { host.appendChild(exCard(ex, key, i)); });
}

/* ---------- word cards: picture + German + Arabic ---------- */
function iconSVG(w) {
  var body = ICON[w] || '<rect x="8" y="8" width="32" height="32" rx="8" fill="#1E3A5F"/>';
  return '<svg viewBox="0 0 48 48" class="wico" aria-hidden="true">' + body + '</svg>';
}
function wordCard(w, i) {
  var c = document.createElement('div');
  c.className = 'wcard';
  var spoken = w[3] || w[0].replace(/…/g, '');
  c.setAttribute('data-say', spoken);
  c.innerHTML = '<span class="wpic">' + iconSVG(w[0]) + '</span>' +
    '<div class="tx"><div class="de">' + artify(w[0]) + '</div><div class="ar">' + w[1] + '</div></div>' +
    '<div class="slowwrap"><div class="spk">🔊</div><div class="spk slow" role="button" aria-label="ببطء">بطيء</div></div>';
  c.addEventListener('click', function () {
    say(spoken); st.words++; save();
    var k = c.querySelector('.spk'); k.textContent = '🔉';
    setTimeout(function () { k.textContent = '🔊'; }, 700);
  });
  c.querySelector('.slow').addEventListener('click', function (e) { e.stopPropagation(); say(spoken, null, .5); st.words++; save(); });
  return c;
}
function fillWords() {
  var host = $('studyList'); if (!host) return;
  host.innerHTML = '';
  WORDS.forEach(function (w, i) { host.appendChild(wordCard(w, i)); });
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
function showSheet(w, a) { $('shW').textContent = w; $('shA').textContent = a; $('sheet').classList.add('on'); }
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
  try { history.replaceState(null, '', '#lektion-1/' + k); } catch (e) { }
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
  var sc = $('scene'); if (sc) sc.innerHTML = sceneSVG();
  fillWords(); fillSent(); fillDlg(); fillGram(); wireRec(); wireLetters();
  renderEx('w'); renderEx('s'); renderEx('g');
  document.querySelectorAll('.tab').forEach(function (b) {
    b.addEventListener('click', function () { setTab(b.dataset.tab); });
  });
  var ps = $('playStudy');
  if (ps) ps.addEventListener('click', function () { playList(ps, '#studyList'); });
  var m = (location.hash || '').match(/lektion-1\/(w|s|g)/);
  setTab(m ? m[1] : 'w');
  paintProgress();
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
