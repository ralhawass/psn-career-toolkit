/* PSN Pediatric Pharmacy Career Toolkit — v4 (clean & direct, no build step) */
(function () {
  'use strict';

  /* ---------- helpers ---------- */
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  function json(k, d) { try { return JSON.parse(store.get(k) || '') || d; } catch (e) { return d; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var lang = store.get('psn-lang') || ((navigator.language || 'en').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en');
  function t(o) { return o ? esc(typeof o === 'string' ? o : (o[lang] || o.en || '')) : ''; }
  function L(en, ar) { return { en: en, ar: ar }; }
  function $(s) { return document.querySelector(s); }
  function $$(s) { return [].slice.call(document.querySelectorAll(s)); }
  function fmtDate(iso) {
    var p = iso.split('-').map(Number);
    return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(p[0], p[1] - 1, p[2], 12)));
  }

  /* ---------- icons ---------- */
  var P = {
    sign: 'M12 3v18M8 21h8M5 6h12l2 2.5L17 11H5zM19 13H8l-2 2 2 2h11z',
    menu: 'M4 7h16M4 12h16M4 17h16',
    close: 'M6 6l12 12M18 6 6 18',
    globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9Z',
    steth: 'M6 3v5a4 4 0 0 0 8 0V3M10 12v3a5 5 0 0 0 10 0v-2M20 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM5 3h2M13 3h2',
    hospital: 'M4 21V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v16M2 21h20M12 7v6M9 10h6M9 21v-4h6v4',
    badge: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.5 14 7 22l5-3 5 3-1.5-8M9.5 9l1.8 1.8L14.8 7.3',
    child: 'M12 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8 21l1-7-3-2 3-3h6l3 3-3 2 1 7M10 21h4',
    star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z',
    map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2ZM9 4v14M15 6v14',
    cap: 'M2 9l10-5 10 5-10 5L2 9ZM6 11v5c3 2 9 2 12 0v-5M22 9v6',
    book: 'M3 5.5C5.5 4 8.5 4 12 6c3.5-2 6.5-2 9-.5V19c-2.5-1.5-5.5-1.5-9 .5-3.5-2-6.5-2-9-.5V5.5ZM12 6v13.5',
    mail: 'M3 6h18v12H3zM3 7l9 6.5L21 7',
    arrow: 'M5 12h14M13 6l6 6-6 6',
    back: 'M19 12H5M11 6l-6 6 6 6',
    chev: 'M9 6l6 6-6 6',
    ext: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
    calendar: 'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5',
    calc: 'M5 3h14v18H5zM8 7h8v3H8zM8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01M16 17.5h.01',
    tasks: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9',
    doc: 'M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h8',
    pill: 'M10.5 20.5 3.5 13.5a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7ZM7 10l7 7',
    search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM21 21l-5-5',
    down: 'M6 9l6 6 6-6',
    print: 'M6 9V3h12v6M6 17H4v-7a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v7h-2M7 14h10v7H7z',
    scale: 'M6 21h12M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0L5 7ZM19 7l-3 7a3 3 0 0 0 6 0l-3-7Z',
    drop: 'M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12Z',
    alert: 'M12 3 2 20h20L12 3ZM12 10v4M12 17h.01',
    baby: 'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM9 12h.01M15 12h.01M10 16a3 3 0 0 0 4 0M12 5c0-1.5 1-2.5 2.5-2.5',
    kidney: 'M8.5 4C5 4 3 7 3 11s2 9 5.5 9S12 17 12 15s-2-2.5-2-4.5S12 8 12 6.5 10.5 4 8.5 4ZM16 6.5c2.5 0 5 2 5 5.5s-2.5 6-5 6',
    iv: 'M8 2h8v9a4 4 0 0 1-8 0V2ZM8 7h8M12 15v4a2 2 0 0 0 2 2h4',
    shield: 'M12 3l8 3v6c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V6l8-3ZM9 12l2 2 4-4',
    users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21a7 7 0 0 1 14 0M17 3.5a4 4 0 0 1 0 7.5M22 21a6 6 0 0 0-4-5.6',
    send: 'M21 3 3 10.5l7 3M21 3l-7.5 18-3.5-7.5M21 3 10 13.5',
  };
  function ic(n, cls) {
    if (n === 'x') return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z"/></svg>';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '><path d="' + P[n] + '"/></svg>';
  }

  /* ---------- building blocks ---------- */
  function act(href, color, icon, title, sub) {
    return '<a class="act ' + color + '" href="' + href + '"><span class="ai">' + ic(icon) + '</span><span><b>' + t(title) + '</b>' + (sub ? '<small>' + t(sub) + '</small>' : '') + '</span>' + ic('arrow', 'go') + '</a>';
  }
  function row(href, icon, title, sub) {
    var ext = /^https?:/.test(href);
    return '<a class="row" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '><span class="ri">' + ic(icon) + '</span><span class="rt">' + title + (sub ? '<small>' + sub + '</small>' : '') + '</span>' + ic(ext ? 'ext' : 'chev', 'end' + (ext ? '' : ' chev')) + '</a>';
  }
  function ticks(a) { return '<ul class="ticks">' + a.map(function (x) { return '<li>' + ic('check') + '<span>' + t(x) + '</span></li>'; }).join('') + '</ul>'; }
  function numList(a) { return '<ol class="num-list">' + a.map(function (x) { return '<li>' + t(x) + '</li>'; }).join('') + '</ol>'; }
  function flag(c) { return '<img src="img/flag-' + c + '.svg" alt="" loading="lazy">'; }

  /* ---------- pages ---------- */
  var pages = {};
  function page(id, parent, title, render, init) { pages[id] = { id: id, parent: parent, title: title, render: render, init: init }; }

  /* HOME */
  var homeCards = [
    ['#roadmap', 'sign', '#3a9a57', '#eef6f0', L('Career Roadmap', 'المسار المهني'), L('From PharmD to pediatric specialist', 'من الصيدلة إلى التخصص في الأطفال')],
    ['#residency', 'cap', '#1f7a99', '#ecf4f8', L('Residency & Training', 'الإقامة والتدريب'), L('Pathways in Saudi Arabia and the US', 'المسارات في السعودية وأمريكا')],
    ['#resources', 'book', '#5b4bb5', '#f1effa', L('Clinical Resources', 'المصادر العلمية'), L('Guidelines, drug information and references', 'الإرشادات ومعلومات الأدوية والمراجع')],
    ['#safety', 'shield', '#b03a5b', '#fbeff2', L('Medication Safety', 'سلامة الأدوية'), L('Pediatric dosing and safe medication use', 'جرعات الأطفال والاستخدام الآمن للأدوية')],
  ];
  page('home', null, L('Pediatric Pharmacy Career Toolkit', 'دليل المسار المهني في صيدلة الأطفال'), function () {
    var en = lang === 'en';
    return '<section class="hero2"><div class="h2-in" dir="' + (en ? 'ltr' : 'rtl') + '">' +
        (en ? '<h1><span class="l1">Pediatric Pharmacy</span><span class="l2">Career Toolkit</span></h1><p class="tg">Small patients. Big impact.</p>'
            : '<h1><span class="l1">دليل المسار المهني</span><span class="l2">في صيدلة الأطفال</span></h1><p class="tg">مرضى صغار، أثر كبير</p>') +
        '<span class="bar"></span><a class="h2-cta" href="#roadmap">' + t(L('Start your roadmap', 'ابدأ خارطة طريقك')) + ic('arrow') + '</a></div></section>' +
      '<div class="wrapx"><nav class="hcards" aria-label="Toolkit">' + homeCards.map(function (c) {
        return '<a class="hc" href="' + c[0] + '" style="--c:' + c[2] + ';--bg:' + c[3] + '"><span class="hci">' + ic(c[1]) + '</span><span class="hct"><b>' + t(c[4]) + '</b><small>' + t(c[5]) + '</small></span>' + ic('chev', 'hcchev') + ic('arrow', 'hcarrow') + '</a>';
      }).join('') + '</nav>' +
      '<a class="hmail" href="#connect"><span class="hmi">' + ic('mail') + '</span><span class="hmt"><b>' + t(L('Join the PSN mailing list', 'انضم إلى القائمة البريدية للشبكة')) + '</b><small>' + t(L('Get updates on events, resources and training opportunities.', 'تصلك أخبار الفعاليات والمصادر وفرص التدريب.')) + '</small></span><span class="hmb">' + t(L('Join', 'انضمام')) + ic('arrow') + '</span></a>' +
      '</div></div>';
  });

  function waves() {
    var d = '';
    for (var i = 0; i < 34; i++) {
      var o = i * 3.2;
      d += '<path d="M-20 ' + (250 + o) + ' C 180 ' + (150 + o * 1.4) + ', 360 ' + (330 - o) + ', 560 ' + (170 + o * .6) + ' S 900 ' + (40 + o) + ', 1240 ' + (80 + o * .8) + '"/>';
    }
    return '<svg class="waves" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="wv" x1="0" x2="1"><stop offset="0" stop-color="#7fa6c9" stop-opacity=".15"/><stop offset=".55" stop-color="#5fae7a" stop-opacity=".55"/><stop offset="1" stop-color="#8aa0d8" stop-opacity=".2"/></linearGradient></defs><g fill="none" stroke="url(#wv)" stroke-width=".8">' + d + '</g></svg>';
  }
  function stethoscope() {
    return '<svg viewBox="0 0 320 240" aria-hidden="true"><defs>' +
      '<linearGradient id="mt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#c3cad3"/><stop offset=".7" stop-color="#eef1f4"/><stop offset="1" stop-color="#8d96a2"/></linearGradient>' +
      '<radialGradient id="df" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#dfe4ea"/><stop offset="1" stop-color="#b8c0ca"/></radialGradient>' +
      '<linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a525c"/><stop offset="1" stop-color="#1f242b"/></linearGradient>' +
      '<filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="6"/></filter></defs>' +
      '<ellipse cx="118" cy="200" rx="70" ry="12" fill="#1b2457" opacity=".18" filter="url(#sh)"/>' +
      '<path d="M178 158 C226 150 250 124 290 112 C318 104 334 92 350 74" fill="none" stroke="url(#tb)" stroke-width="15" stroke-linecap="round"/>' +
      '<path d="M178 158 C226 150 250 124 290 112 C318 104 334 92 350 74" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round" transform="translate(-1 -4)"/>' +
      '<rect x="160" y="148" width="26" height="16" rx="6" fill="url(#mt)" transform="rotate(-12 173 156)"/>' +
      '<ellipse cx="118" cy="182" rx="64" ry="30" fill="#7c8592"/>' +
      '<ellipse cx="118" cy="172" rx="64" ry="30" fill="url(#mt)"/>' +
      '<ellipse cx="118" cy="170" rx="50" ry="22" fill="url(#df)"/>' +
      '<ellipse cx="104" cy="164" rx="20" ry="7" fill="#fff" opacity=".7"/>' +
      '</svg>';
  }
  function calArt() {
    var c = ''; for (var r = 0; r < 4; r++) for (var k = 0; k < 6; k++) c += '<rect x="' + (14 + k * 20) + '" y="' + (26 + r * 18) + '" width="10" height="6" rx="2"/>';
    return '<svg class="calart" viewBox="0 0 140 100" aria-hidden="true"><g fill="#1b2457" opacity=".08">' + c + '</g><rect x="10" y="10" width="124" height="8" rx="3" fill="#1b2457" opacity=".06"/></svg>';
  }

  /* ROADMAP */
  var stages = [
    { ph: 'school', icon: 'cap', dur: L('Years 1–5', 'السنوات 1–5'), t: L('Pharmacy school', 'كلية الصيدلة'), goal: L('Build a strong foundation and GPA', 'ابنِ أساساً متيناً ومعدلاً مرتفعاً'),
      key: L('GPA = 30% of matching score', 'المعدل = 30% من نقاط المفاضلة'),
      todo: [L('Keep your GPA high — it is 30% of the SCFHS matching score', 'حافظ على معدل مرتفع، فهو 30% من نقاط مفاضلة الهيئة'), L('Focus on pediatric pharmacotherapy and calculations', 'ركّز على العلاج الدوائي للأطفال والحسابات الصيدلانية'), L('Start a research project with a faculty mentor', 'ابدأ مشروعاً بحثياً مع مرشد من هيئة التدريس'), L('Volunteer in healthcare and keep the certificates', 'تطوّع في المجال الصحي واحتفظ بالشهادات')] },
    { ph: 'intern', icon: 'hospital', dur: L('1 year', 'سنة'), t: L('Internship year', 'سنة الامتياز'), goal: L('Get real pediatric exposure', 'اكتسب خبرة فعلية في رعاية الأطفال'),
      key: L('Certificate required to apply', 'الشهادة مطلوبة للتقديم'),
      todo: [L('Request pediatric, NICU or PICU rotations', 'اطلب دورات في الأطفال أو العناية المركزة لحديثي الولادة أو للأطفال'), L('Present at least one pediatric case', 'اعرض حالة أطفال واحدة على الأقل'), L('Ask preceptors for reference letters', 'اطلب خطابات توصية من مدربيك'), L('Collect your internship completion certificate', 'استلم شهادة إتمام الامتياز')] },
    { ph: 'license', icon: 'badge', dur: L('Before applying', 'قبل التقديم'), t: L('SPLE & SCFHS registration', 'اختبار SPLE والتسجيل في الهيئة'), goal: L('Become a licensed pharmacist', 'احصل على الترخيص المهني'),
      key: L('SPLE = 55% of matching score', 'SPLE = 55% من نقاط المفاضلة'),
      todo: [L('Pass the SPLE — results are valid for 5 years', 'اجتز SPLE، والنتيجة صالحة 5 سنوات'), L('Complete SCFHS registration and classification', 'أكمل التسجيل والتصنيف المهني في الهيئة'), L('Convert your score to a percentage with the SCFHS tool', 'حوّل درجتك إلى نسبة مئوية بأداة الهيئة')],
      links: [['https://goodstanding.scfhs.org.sa/en/E-Services/weighted_score', L('SCFHS score converter', 'أداة تحويل الدرجة')]] },
    { ph: 'apply', icon: 'send', dur: L('SCFHS matching', 'مفاضلة الهيئة'), t: L('Apply for residency', 'التقديم على الإقامة'), goal: L('Secure a Clinical Pharmacy Diploma seat', 'احصل على مقعد في دبلوم الصيدلة السريرية'),
      key: L('Short window — 2026 cycle: 12–28 Jan', 'فترة قصيرة — دورة 2026: 12–28 يناير'),
      todo: [L('Apply on the SCFHS portal during the window', 'قدّم عبر بوابة الهيئة خلال الفترة المحددة'), L('Upload portfolio evidence (up to 15 points)', 'ارفع شواهد ملفك المهني (حتى 15 نقطة)'), L('Interview, then rank your training centres', 'أجرِ المقابلات ثم رتّب مراكز التدريب')],
      links: [['#ksa/dates', L('Application dates', 'مواعيد التقديم')], ['#ksa/calculator', L('Score calculator', 'حاسبة النقاط')], ['#ksa/checklist', L('My checklist', 'قائمتي')]] },
    { ph: 'diploma', icon: 'steth', dur: L('≈ 2 years', 'نحو سنتين'), t: L('Clinical Pharmacy Diploma', 'دبلوم الصيدلة السريرية'), goal: L('General clinical residency (or ASHP-accredited PGY1)', 'إقامة سريرية عامة (أو PGY1 معتمد من ASHP)'),
      key: L('Pass final written & clinical exams', 'اجتز الاختبارات النهائية التحريرية والسريرية'),
      todo: [L('Core rotations: internal medicine, ID, critical care, cardiology', 'دورات أساسية: الباطنة والأمراض المعدية والعناية المركزة والقلب'), L('Use electives to gain pediatric experience', 'استفد من الدورات الاختيارية لاكتساب خبرة في الأطفال'), L('Pass the final written and clinical exams', 'اجتز الاختبارات النهائية التحريرية والسريرية')] },
    { ph: 'peds', icon: 'child', dur: L('≈ 1 year', 'نحو سنة'), t: L('Pediatric specialty', 'تخصص صيدلة الأطفال'), goal: L('Saudi Board clinical pharmacy (pediatrics) or PGY2', 'البورد السعودي للصيدلة السريرية (الأطفال) أو PGY2'),
      key: L('Apply in your final Diploma year', 'قدّم في السنة الأخيرة من الدبلوم'),
      todo: [L('Applications open mid-year (2027 cycle: 6–23 Jul 2026)', 'يفتح التقديم منتصف العام (دورة 2027: 6–23 يوليو 2026)'), L('Interviews Aug–Sep; training starts in January', 'المقابلات أغسطس–سبتمبر، ويبدأ التدريب في يناير'), L('Finish with SCFHS final written and clinical exams', 'اختتم باختبارات الهيئة النهائية التحريرية والسريرية')],
      links: [[PSN.residencyLinks[3].url, L('Exam blueprint', 'مخطط الاختبار')]] },
    { ph: 'career', icon: 'star', dur: L('Career', 'المسيرة المهنية'), t: L('Pediatric clinical pharmacist', 'صيدلي إكلينيكي للأطفال'), goal: L('Practise, specialise further and give back', 'مارِس وتخصّص أكثر وردّ الجميل'),
      key: L('Practise per SCFHS classification', 'الممارسة وفق تصنيف الهيئة'),
      todo: [L('Work in pediatric wards, PICU, NICU, oncology or clinics', 'اعمل في أقسام الأطفال أو العناية المركزة أو حديثي الولادة أو الأورام أو العيادات'), L('Consider BCPPS board certification', 'فكّر في شهادة البورد BCPPS'), L('Precept, teach, research — and join PSN activities', 'درّب ودرّس وابحث، وشارك في أنشطة الشبكة')] },
  ];
  var you = [['school', L('Student', 'طالب')], ['intern', L('Intern', 'امتياز')], ['license', L('Graduate', 'خريج')], ['diploma', L('Diploma resident', 'مقيم دبلوم')], ['peds', L('Pediatric resident', 'مقيم أطفال')]];
  page('roadmap', 'home', L('Career Roadmap', 'المسار المهني'), function () {
    var me = store.get('psn-stage') || 'school';
    var seg = [['school', 5, '#3a9a57', L('Pharmacy school', 'الكلية')], ['intern', 1, '#1f8fb0', L('Internship', 'الامتياز')], ['diploma', 2, '#2d3d8a', L('Diploma', 'الدبلوم')], ['peds', 1, '#b03a5b', L('Pediatrics', 'الأطفال')]];
    return '<div class="rm-sum"><div class="rm-yrs"><b>≈ 9</b><span>' + t(L('years from first year to pediatric specialist', 'سنوات من السنة الأولى حتى التخصص في الأطفال')) + '</span></div>' +
        '<div class="rm-bar">' + seg.map(function (x) { return '<span style="flex:' + x[1] + ';background:' + x[2] + '"><em>' + x[1] + (lang === 'ar' ? ' س' : 'y') + '</em></span>'; }).join('') + '</div>' +
        '<div class="rm-leg">' + seg.map(function (x) { return '<span><i style="background:' + x[2] + '"></i>' + t(x[3]) + '</span>'; }).join('') + '</div>' +
        '<p class="rm-note">' + t(L('Typical direct pathway. Licensing and application time can add months.', 'المسار المباشر المعتاد، وقد يضيف الترخيص والتقديم بضعة أشهر.')) + '</p></div>' +
      '<div class="rm-you"><span>' + t(L('Where are you now?', 'أين أنت الآن؟')) + '</span><div class="rm-chips">' + you.map(function (y) { return '<button type="button" class="ych' + (me === y[0] ? ' on' : '') + '" data-s="' + y[0] + '">' + t(y[1]) + '</button>'; }).join('') + '</div></div>' +
      '<ol class="rm">' + stages.map(function (st, i) {
        var idx = stages.map(function (x) { return x.ph; }).indexOf(me), cls = i < idx ? 'done' : i === idx ? 'now' : '';
        return '<li class="rms ' + cls + '" id="st-' + st.ph + '"><span class="rmn">' + (i < idx ? ic('check') : i + 1) + '</span>' +
          '<details' + (i === idx ? ' open' : '') + '><summary><span class="rmi">' + ic(st.icon) + '</span><span class="rmt"><small>' + t(st.dur) + '</small><b>' + t(st.t) + '</b><em>' + t(st.goal) + '</em></span>' + ic('down', 'rmv') + '</summary>' +
          '<div class="rmb"><p class="rmk">' + ic('star') + t(st.key) + '</p><ul class="ticks">' + st.todo.map(function (x) { return '<li>' + ic('check') + '<span>' + t(x) + '</span></li>'; }).join('') + '</ul>' +
          (st.links ? '<div class="rml">' + st.links.map(function (l) { var ext = /^https?:/.test(l[0]); return '<a href="' + esc(l[0]) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + t(l[1]) + ic(ext ? 'ext' : 'arrow') + '</a>'; }).join('') + '</div>' : '') +
          '</div></details></li>';
      }).join('') + '</ol>' +
      '<div class="h2">' + t(L('Build your portfolio along the way', 'ابنِ ملفك المهني خلال رحلتك')) + '</div>' +
      '<div class="pts">' + [[L('Research publication', 'بحث منشور'), 5], [L('Clinical experience ≥ 6 months', 'خبرة سريرية 6 أشهر+'), 3], [L('Postgraduate degree', 'دراسات عليا'), 3], [L('Healthcare volunteering', 'تطوع صحي'), 2], [L('Healthcare employment', 'عمل في منشأة صحية'), 2]].map(function (x) { return '<div><b>+' + x[1] + '</b><span>' + t(x[0]) + '</span></div>'; }).join('') + '</div>' +
      '<p class="hint">' + t(L('SCFHS portfolio points (max 15), 2026 matching booklet.', 'نقاط الملف المهني في الهيئة (15 كحد أقصى)، دليل المطابقة 2026.')) + ' <a href="#ksa/calculator">' + t(L('Try the calculator', 'جرّب الحاسبة')) + '</a></p>';
  }, function () {
    $$('.ych').forEach(function (b) { b.onclick = function () { store.set('psn-stage', b.dataset.s); var y = window.scrollY; render(); window.scrollTo(0, y); var el = $('#st-' + b.dataset.s); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }; });
  });

  /* RESIDENCY */
  page('residency', 'home', L('Residency', 'الإقامة'), function () {
    function c(href, code, name, sub) { return '<a class="ctry" href="' + href + '"><span class="fl">' + flag(code) + '</span><span class="cb"><span><b>' + t(name) + '</b><small>' + t(sub) + '</small></span><span class="go">' + ic('arrow') + '</span></span></a>'; }
    return '<div class="ctrys">' + c('#ksa', 'sa', L('Saudi Arabia', 'المملكة العربية السعودية'), L('SCFHS pathway', 'مسار الهيئة السعودية للتخصصات الصحية')) + c('#usa', 'us', L('United States', 'الولايات المتحدة'), L('ASHP residency for Saudi graduates', 'إقامة ASHP لخريجي المملكة')) + '</div>';
  });

  page('ksa', 'residency', L('Saudi Arabia', 'السعودية'), function () {
    return '<div class="acts">' +
      act('#ksa/requirements', 'c-navy', 'list', L('Requirements & Steps', 'المتطلبات والخطوات')) +
      act('#ksa/dates', 'c-green', 'calendar', L('Application Dates', 'مواعيد التقديم')) +
      act('#ksa/calculator', 'c-teal', 'calc', L('Score Calculator', 'حاسبة النقاط')) +
      act('#ksa/checklist', 'c-blue', 'tasks', L('My Checklist', 'قائمتي')) +
      '</div>';
  });

  page('ksa/requirements', 'ksa', L('Requirements & Steps', 'المتطلبات والخطوات'), function () {
    return '<p class="h">' + t(L('You need', 'تحتاج إلى')) + '</p>' + ticks([
        L('PharmD or BPharm degree', 'درجة دكتور صيدلة أو بكالوريوس صيدلة'), L('Internship completion certificate', 'شهادة إتمام الامتياز'),
        L('Transcript with GPA', 'السجل الأكاديمي مع المعدل'), L('Medical fitness', 'اللياقة الطبية'),
        L('SPLE pass (valid 5 years)', 'اجتياز SPLE (صالح 5 سنوات)'), L('Valid SCFHS classification', 'تصنيف مهني ساري'),
      ]) +
      '<div class="h2">' + t(L('Steps', 'الخطوات')) + '</div>' + numList([
        L('Apply on the SCFHS portal', 'قدّم عبر بوابة الهيئة'), L('Upload portfolio evidence', 'ارفع شواهد الملف المهني'),
        L('Get your aggregate score', 'احصل على مجموع نقاطك'), L('Interview at centres', 'المقابلات في المراكز'),
        L('Rank your centres', 'رتّب المراكز'), L('Match results → register', 'نتائج المطابقة ← التسجيل'),
        L('≈ 2 yrs Diploma, then pediatric specialty', 'الدبلوم نحو سنتين ثم تخصص الأطفال'),
      ]) +
      '<div class="h2">' + t(L('Official links', 'روابط رسمية')) + '</div><div class="rows">' +
        row(lang === 'ar' ? 'https://scfhs.org.sa/ar/training/applying-to-postgraduate-programs/AFSP' : 'https://scfhs.org.sa/en/training/applying-to-postgraduate-programs/AFSP', 'doc', t(L('SCFHS application', 'التقديم في الهيئة'))) +
        row(PSN.residencyLinks[1].url, 'doc', t(L('Matching booklet 2026', 'دليل المطابقة 2026'))) +
        row(PSN.residencyLinks[3].url, 'doc', t(L('Pediatric exam blueprint', 'مخطط اختبار الأطفال'))) +
        row('https://scfhs.org.sa/en/postgraduate-programs-table', 'doc', t(L('Accredited programs', 'البرامج المعتمدة'))) +
      '</div><p class="hint">' + t(L('Always confirm on the SCFHS website.', 'تأكد دائماً من موقع الهيئة.')) + '</p>';
  });

  page('ksa/dates', 'ksa', L('Application Dates', 'مواعيد التقديم'), function () {
    var short = [L('Clinical Pharmacy Diploma · 2027', 'دبلوم الصيدلة السريرية · 2027'), L('Clinical Pharmacy Diploma · 2026', 'دبلوم الصيدلة السريرية · 2026'), L('Pediatric specialty · 2027', 'تخصص الأطفال · 2027'), L('Pediatric specialty · 2028', 'تخصص الأطفال · 2028')];
    var lab = { open: [L('Open', 'مفتوح'), 'green'], closed: [L('Closed', 'مغلق'), 'gray'], expected: [L('Expected', 'متوقع'), 'amber'] };
    var exp = [L('Expected early January', 'متوقع مطلع يناير'), null, null, L('Expected around July 2027', 'متوقع نحو يوليو 2027')];
    return PSN.periods.map(function (p, i) {
      var s = lab[p.status];
      return '<div class="per"><div class="ph"><b>' + t(short[i] || p.title) + '</b><span class="tag ' + s[1] + '">' + t(s[0]) + '</span></div>' +
        (p.rows.length ? '<ul>' + p.rows.map(function (r) { return '<li><span>' + t(r) + '</span><time>' + fmtDate(r.d) + (r.d2 ? ' – ' + fmtDate(r.d2) : '') + '</time></li>'; }).join('') + '</ul>' : '<p>' + t(exp[i]) + '</p>') + '</div>';
    }).join('') + '<p class="hint">' + t(L('Dates change every cycle — confirm on SCFHS.', 'تتغير المواعيد كل دورة، تأكد من الهيئة.')) + '</p>';
  });

  page('ksa/calculator', 'ksa', L('Score Calculator', 'حاسبة النقاط'), function () {
    var s = json('psn-calc', {});
    return '<div class="score" aria-live="polite"><div class="big" id="c-t">0</div><div class="parts" id="c-p"></div></div>' +
      '<label class="field"><span>' + t(L('GPA', 'المعدل')) + '</span><div class="two"><input id="c-g" type="number" inputmode="decimal" step="0.01" min="0" placeholder="4.50" value="' + esc(s.gpa || '') + '"><select id="c-s" aria-label="scale"><option value="5"' + (s.scale === '4' ? '' : ' selected') + '>/ 5</option><option value="4"' + (s.scale === '4' ? ' selected' : '') + '>/ 4</option></select></div></label>' +
      '<label class="field"><span>' + t(L('SPLE (%)', 'SPLE (%)')) + '</span><input id="c-e" type="number" inputmode="decimal" min="0" max="100" placeholder="75" value="' + esc(s.exam || '') + '"><small><a href="https://goodstanding.scfhs.org.sa/en/E-Services/weighted_score" target="_blank" rel="noopener noreferrer">' + t(L('Convert your 200–800 score (SCFHS)', 'حوّل درجتك 200–800 (الهيئة)')) + '</a></small></label>' +
      '<div class="field"><span>' + t(L('Portfolio', 'الملف المهني')) + '</span>' + [
        ['pub', 5, L('Research publication', 'بحث منشور')], ['deg', 3, L('Postgraduate degree', 'دراسات عليا')], ['vol', 2, L('Healthcare volunteering', 'تطوع صحي')],
        ['exp', 3, L('≥ 6 months clinical experience', 'خبرة سريرية 6 أشهر+')], ['job', 2, L('Healthcare employment', 'عمل في منشأة صحية')],
      ].map(function (p) { var on = s.p && s.p.indexOf(p[0]) > -1; return '<label class="opt' + (on ? ' on' : '') + '"><input type="checkbox" value="' + p[0] + '" data-pts="' + p[1] + '"' + (on ? ' checked' : '') + '><span>' + t(p[2]) + '</span><span class="pts">+' + p[1] + '</span></label>'; }).join('') + '</div>' +
      '<p class="hint">' + t(L('Estimate · SCFHS 2026 weights: 55% exam, 30% GPA, 15% portfolio', 'تقدير · أوزان الهيئة 2026: 55% اختبار، 30% معدل، 15% ملف')) + '</p>';
  }, function () {
    var g = $('#c-g'), sc = $('#c-s'), e = $('#c-e'), bx = $$('.opt input');
    function calc() {
      var gv = parseFloat(g.value), ev = parseFloat(e.value);
      var gp = isNaN(gv) ? 0 : Math.max(0, Math.min(gv / +sc.value, 1)) * 30, ep = isNaN(ev) ? 0 : Math.max(0, Math.min(ev, 100)) * .55, pp = 0, ids = [];
      bx.forEach(function (b) { b.parentNode.classList.toggle('on', b.checked); if (b.checked) { pp += +b.dataset.pts; ids.push(b.value); } });
      $('#c-t').innerHTML = (gp + ep + pp).toFixed(1) + '<small> /100</small>';
      function bar(l, v, m) { return '<div>' + l + ' · ' + v.toFixed(1) + '/' + m + '<div class="bar"><i style="width:' + v / m * 100 + '%"></i></div></div>'; }
      $('#c-p').innerHTML = bar(t(L('Exam', 'الاختبار')), ep, 55) + bar(t(L('GPA', 'المعدل')), gp, 30) + bar(t(L('Portfolio', 'الملف')), Math.min(pp, 15), 15);
      store.set('psn-calc', JSON.stringify({ gpa: g.value, scale: sc.value, exam: e.value, p: ids }));
    }
    [g, sc, e].concat(bx).forEach(function (x) { x.addEventListener('input', calc); x.addEventListener('change', calc); });
    calc();
  });

  page('ksa/checklist', 'ksa', L('My Checklist', 'قائمتي'), function () {
    var d = json('psn-check', {}), n = 0, tot = 0;
    var groups = PSN.checklist.map(function (g, gi) {
      return '<div class="group"><b>' + t(g) + '</b>' + g.items.map(function (it, ii) { var id = gi + '-' + ii, on = !!d[id]; tot++; if (on) n++; return '<label class="ck' + (on ? ' done' : '') + '"><input type="checkbox" data-id="' + id + '"' + (on ? ' checked' : '') + '><span>' + t(it) + '</span></label>'; }).join('') + '</div>';
    }).join('');
    return '<p class="h">' + t(L('Progress', 'التقدّم')) + '<small id="k-n">' + n + '/' + tot + '</small></p><div class="prog"><i id="k-b" style="width:' + Math.round(n / tot * 100) + '%"></i></div>' + groups +
      '<div style="height:16px"></div><button class="btn navy noprint" type="button" id="k-print">' + ic('print') + t(L('Print / PDF', 'طباعة / PDF')) + '</button>';
  }, function () {
    var bx = $$('.ck input');
    bx.forEach(function (b) { b.addEventListener('change', function () {
      var d = {}, n = 0; bx.forEach(function (x) { x.parentNode.classList.toggle('done', x.checked); if (x.checked) { d[x.dataset.id] = 1; n++; } });
      store.set('psn-check', JSON.stringify(d)); $('#k-n').textContent = n + '/' + bx.length; $('#k-b').style.width = Math.round(n / bx.length * 100) + '%';
    }); });
    $('#k-print').onclick = function () { try { window.print(); } catch (e) {} };
  });

  /* USA */
  var usSteps = [
    [L('Saudi licence first', 'الترخيص السعودي أولاً'), L('Pass the SPLE and register with SCFHS — FPGEC requires an unrestricted licence', 'اجتز SPLE وسجّل في الهيئة، إذ تشترط FPGEC ترخيصاً غير مقيّد')],
    [L('Credential evaluation (ECE)', 'معادلة المؤهل (ECE)'), L('Send transcripts and degree to ECE · 5-year+ program required if graduated after 2003', 'أرسل السجل والشهادة إلى ECE · يُشترط برنامج 5 سنوات فأكثر للخريجين بعد 2003')],
    [L('English test', 'اختبار اللغة الإنجليزية'), L('TOEFL iBT, or OET for Pharmacy (from 11 Jan 2027)', 'TOEFL iBT أو OET للصيدلة (من 11 يناير 2027)')],
    [L('FPGEC application (NABP)', 'التقديم على FPGEC لدى NABP'), L('Apply via NABP e-Profile · licence proof in a sealed envelope', 'عبر حساب NABP · إثبات الترخيص في ظرف مختوم')],
    [L('Pass the FPGEE', 'اجتياز FPGEE'), L('Equivalency exam · score 75+ → FPGEC certificate', 'اختبار المعادلة · 75 فأكثر ← شهادة FPGEC')],
    [L('US state licence', 'ترخيص الولاية الأمريكية'), L('Intern hours (vary by state) + NAPLEX + MPJE', 'ساعات تدريب (تختلف حسب الولاية) + NAPLEX + MPJE')],
    [L('ASHP Match · PGY1', 'مطابقة ASHP · PGY1'), L('Upload your FPGEC certificate or state licence to PhORCAS, then register', 'ارفع شهادة FPGEC أو ترخيص الولاية إلى PhORCAS ثم سجّل')],
    [L('PGY2 Pediatrics', 'PGY2 في الأطفال'), L('Specialised pediatric residency', 'إقامة متخصصة في صيدلة الأطفال')],
  ];
  page('usa', 'residency', L('United States', 'الولايات المتحدة'), function () {
    return '<p class="h"><span class="flagchip">' + flag('us') + '</span>' + t(L('Steps for Saudi graduates', 'خطوات خريجي المملكة')) + '</p>' +
      '<ol class="tl">' + usSteps.map(function (s, i) { return '<li><span class="num">' + (i + 1) + '</span><div class="box"><b>' + t(s[0]) + '</b><p>' + t(s[1]) + '</p></div></li>'; }).join('') + '</ol>' +
      '<div class="h2">' + t(L('Good to know', 'معلومة مهمة')) + '</div>' + ticks([L('Check visa sponsorship with each program', 'تحقق من كفالة التأشيرة لدى كل برنامج'), L('Scholarship route: Ministry of Education agreements', 'مسار الابتعاث: اتفاقيات وزارة التعليم'), L('ASHP-accredited PGY1 also exists in KSA (KFSH&RC, KSU)', 'توجد برامج PGY1 معتمدة من ASHP في المملكة (التخصصي، جامعة الملك سعود)')]) +
      '<div class="h2">' + t(L('Official links', 'روابط رسمية')) + '</div><div class="rows">' +
        row('https://nabp.pharmacy/programs/foreign-pharmacy/', 'doc', 'NABP · FPGEC Certification') + row('https://nabp.pharmacy/programs/fpgee/', 'doc', 'NABP · FPGEE') + row('https://www.natmatch.com/ashprmp/rules.html', 'doc', 'ASHP Match · Rules & Eligibility') +
      '</div><p class="hint">' + t(L('Requirements vary by state and program.', 'تختلف المتطلبات حسب الولاية والبرنامج.')) + '</p>';
  });

  /* RESOURCES */
  var rs = { tab: 'g', q: '', cat: 'all' };
  page('resources', 'home', L('Clinical Resources', 'المصادر العلمية'), function () {
    var tabs = [['g', L('Guidelines', 'الإرشادات')], ['k', L('KIDs List', 'قائمة KIDs')], ['d', L('Drug info', 'الأدوية')]];
    return '<div class="seg" role="tablist">' + tabs.map(function (x) { return '<button type="button" role="tab" data-t="' + x[0] + '" aria-selected="' + (rs.tab === x[0]) + '"' + (rs.tab === x[0] ? ' class="on"' : '') + '>' + t(x[1]) + '</button>'; }).join('') + '</div><div id="r-body"></div>';
  }, function () {
    var names = {}; PSN.guideCats.forEach(function (c) { names[c.id] = c; });
    function gRow(g) {
      return '<a class="row" href="' + esc(g.url) + '" target="_blank" rel="noopener noreferrer"><span class="ri">' + ic(g.cat === 'refs' ? 'pill' : 'doc') + '</span><span class="rt"><span lang="en" dir="ltr" style="display:block;text-align:start">' + esc(g.title) + '</span><span class="meta">' + (g.tag ? '<span class="tag ksa">KSA</span>' : '') + (g.year ? '<span class="tag gray">' + g.year + '</span>' : '') + esc(g.org) + '</span></span>' + ic('ext', 'end') + '</a>';
    }
    function list() {
      var q = rs.q.trim().toLowerCase();
      var items = PSN.guidelines.filter(function (g) { return g.cat !== 'refs' && !/KIDs/.test(g.title) && (rs.cat === 'all' || g.cat === rs.cat) && (!q || (g.title + ' ' + g.org + ' ' + names[g.cat].en + ' ' + names[g.cat].ar).toLowerCase().indexOf(q) > -1); });
      $('#g-l').innerHTML = items.length ? items.map(gRow).join('') : '<p class="hint">' + t(L('No results', 'لا توجد نتائج')) + '</p>';
    }
    function draw() {
      var b = $('#r-body');
      if (rs.tab === 'g') {
        b.innerHTML = '<label class="search"><span class="sr">Search</span>' + ic('search') + '<input id="g-q" type="search" placeholder="' + t(L('PALS, sepsis, asthma…', 'PALS، sepsis، asthma…')) + '" value="' + esc(rs.q) + '"></label>' +
          '<div class="chipbar">' + [{ id: 'all', en: 'All', ar: 'الكل' }].concat(PSN.guideCats.filter(function (c) { return c.id !== 'refs'; })).map(function (c) { return '<button type="button" class="chip' + (rs.cat === c.id ? ' on' : '') + '" data-c="' + c.id + '">' + t(c) + '</button>'; }).join('') + '</div><div class="rows" id="g-l"></div>';
        $('#g-q').oninput = function (e) { rs.q = e.target.value; list(); };
        $$('.chip').forEach(function (c) { c.onclick = function () { rs.cat = c.dataset.c; $$('.chip').forEach(function (x) { x.classList.toggle('on', x === c); }); list(); }; });
        list();
      } else if (rs.tab === 'd') {
        b.innerHTML = '<div class="rows">' + PSN.guidelines.filter(function (g) { return g.cat === 'refs'; }).map(gRow).join('') + '</div>';
      } else {
        b.innerHTML = kidsBlock();
      }
    }
    $$('.seg button').forEach(function (btn) { btn.onclick = function () { rs.tab = btn.dataset.t; $$('.seg button').forEach(function (x) { var on = x === btn; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); }); draw(); }; });
    draw();
  });

  /* KIDs List (verified against the 2025 publication) */
  var kids = [
    ['Codeine', L('< 12 yr', 'أقل من 12 سنة'), L('Avoid', 'تجنّب'), L('Respiratory failure, death', 'فشل تنفسي ووفاة')],
    ['Tramadol', L('< 12 yr', 'أقل من 12 سنة'), L('Avoid', 'تجنّب'), L('Respiratory failure, death', 'فشل تنفسي ووفاة')],
    ['Promethazine', L('< 2 yr', 'أقل من سنتين'), L('Avoid', 'تجنّب'), L('Respiratory failure, death', 'فشل تنفسي ووفاة')],
    ['Benzocaine (oral, topical)', L('< 2 yr', 'أقل من سنتين'), L('Avoid', 'تجنّب'), L('Methemoglobinemia', 'ميتهيموغلوبين الدم')],
    ['Aspirin / salicylates', L('≤ 18 yr + viral illness', '18 سنة فأقل مع عدوى فيروسية'), L('Caution', 'بحذر'), L('Reye syndrome', 'متلازمة راي')],
    ['Tetracyclines', L('< 8 yr', 'أقل من 8 سنوات'), L('Caution', 'بحذر'), L('Tooth discoloration', 'تصبغ الأسنان')],
    ['Ceftriaxone', L('< 3 wk', 'أقل من 3 أسابيع'), L('Caution', 'بحذر'), L('Kernicterus', 'اليرقان النووي')],
    ['Chloramphenicol', L('< 1 mo', 'أقل من شهر'), L('Avoid*', 'تجنّب*'), L('Gray baby syndrome', 'متلازمة الطفل الرمادي')],
    ['Benzyl alcohol (excipient)', L('< 1 mo', 'أقل من شهر'), L('Limit', 'حدّ أقصى'), L('Gasping syndrome · avoid > 99 mg/kg/day', 'متلازمة اللهاث · تجنّب أكثر من 99 ملغم/كغم/يوم')],
    ['Propylene glycol (excipient)', L('< 5 yr', 'أقل من 5 سنوات'), L('Limit', 'حدّ أقصى'), L('Lactic acidosis, CNS depression · avoid > 1 mg/kg/day (< 1 mo), > 50 mg/kg/day (1 mo–5 yr)', 'حماض لبني وتثبيط عصبي · تجنّب أكثر من 1 ملغم/كغم/يوم (أقل من شهر) و50 ملغم/كغم/يوم (شهر–5 سنوات)')],
  ];
  function kidsBlock() {
    return '<div class="feature"><span class="tag green">2025</span><b>KIDs List of Key Potentially Inappropriate Drugs in Pediatrics</b><small>' + t(L('Pediatric Pharmacy Association · J Pediatr Pharmacol Ther', 'جمعية صيدلة الأطفال · مجلة JPPT')) + '</small>' +
      '<div class="fbtns"><a class="btn navy" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12351480/" target="_blank" rel="noopener noreferrer">' + t(L('Open full list', 'فتح القائمة كاملة')) + ic('ext') + '</a><a class="btn ghost" href="https://ppag.org/resources/publications/kids-list/" target="_blank" rel="noopener noreferrer">PPA</a></div></div>' +
      '<div class="h2">' + t(L('Examples from the list', 'أمثلة من القائمة')) + '</div>' +
      '<div class="ktable">' + kids.map(function (k) {
        return '<div class="krow"><div><b lang="en" dir="ltr">' + esc(k[0]) + '</b><small>' + t(k[3]) + '</small></div><div class="kage"><span>' + t(k[1]) + '</span><em class="' + (/Avoid|Limit/.test(k[2].en) ? 'av' : 'ca') + '">' + t(k[2]) + '</em></div></div>';
      }).join('') + '</div>' +
      '<p class="hint">' + t(L('A decision aid, not an absolute contraindication. *Unless serum concentrations are monitored.', 'أداة مساعدة للقرار وليست مانعاً مطلقاً. *ما لم تُراقب التراكيز في الدم.')) + '</p>';
  }

  /* MEDICATION SAFETY — dosing errors, calculations, code dosing, weaning */
  var checks5 = [
    L('Weight in kg, measured recently', 'الوزن بالكيلوغرام ومقاس حديثاً'),
    L('Unit: per dose or per day?', 'الوحدة: لكل جرعة أم لليوم؟'),
    L('Concentration of the product in hand', 'تركيز المستحضر المتوفر فعلاً'),
    L('Below the maximum (adult) dose', 'لا تتجاوز الحد الأقصى (جرعة البالغ)'),
    L('Independent double check for high-alert drugs', 'تحقق مزدوج مستقل للأدوية عالية الخطورة'),
  ];
  var safety = [
    { icon: 'calc', c: '#2d3d8a', h: L('Dose calculations', 'حساب الجرعات'), pts: [
      L('mg/kg/dose is given each time; mg/kg/day is divided across the day. Mixing them up multiplies or divides the dose.', 'ملغم/كغم/جرعة تُعطى كل مرة، أما ملغم/كغم/يوم فتُقسّم على اليوم. الخلط بينهما يضاعف الجرعة أو يقللها.'),
      L('Volume (mL) = dose (mg) ÷ concentration (mg/mL). Confirm which strength is stocked.', 'الحجم (مل) = الجرعة (ملغم) ÷ التركيز (ملغم/مل). تأكد من التركيز المتوفر.'),
      L('Cap at the maximum dose — weight-based doses in heavier children can exceed adult doses.', 'التزم بالحد الأقصى، فالجرعات حسب الوزن قد تتجاوز جرعة البالغ لدى الأطفال الأثقل وزناً.'),
    ], ex: [
      L('Drug X 30 mg/kg/day every 8 h · 10 kg → 300 mg/day ÷ 3 = 100 mg per dose', 'دواء س 30 ملغم/كغم/يوم كل 8 ساعات · 10 كغم ← 300 ملغم/يوم ÷ 3 = 100 ملغم للجرعة'),
      L('100 mg · suspension 250 mg/5 mL = 50 mg/mL → 100 ÷ 50 = 2 mL', '100 ملغم · معلق 250 ملغم/5 مل = 50 ملغم/مل ← 100 ÷ 50 = 2 مل'),
    ] },
    { icon: 'iv', c: '#1f8fb0', h: L('Infusion rates', 'معدلات التسريب'), pts: [
      L('Check the time unit: mcg/kg/min is not mcg/kg/h (a 60-fold difference).', 'انتبه لوحدة الزمن: ميكروغرام/كغم/دقيقة تختلف عن ميكروغرام/كغم/ساعة (فرق 60 ضعفاً).'),
      L('Use standard concentrations and the smart-pump drug library.', 'استخدم التراكيز المعيارية ومكتبة الأدوية في المضخة الذكية.'),
      L('Count fluid from infusions and flushes in small children.', 'احسب السوائل الناتجة عن المحاليل والغسولات لدى الأطفال الصغار.'),
    ], fx: L('mL/h = dose (mcg/kg/min) × weight (kg) × 60 ÷ concentration (mcg/mL)', 'مل/ساعة = الجرعة (ميكروغرام/كغم/دقيقة) × الوزن (كغم) × 60 ÷ التركيز (ميكروغرام/مل)'),
      ex: [L('Drug X 0.1 mcg/kg/min · 10 kg · 40 mcg/mL → 0.1 × 10 × 60 ÷ 40 = 1.5 mL/h', 'دواء س 0.1 ميكروغرام/كغم/دقيقة · 10 كغم · 40 ميكروغرام/مل ← 0.1 × 10 × 60 ÷ 40 = 1.5 مل/ساعة')] },
    { icon: 'alert', c: '#cd2556', h: L('10-fold & decimal errors', 'أخطاء العشرة أضعاف والفاصلة العشرية'), pts: [
      L('Always a leading zero: 0.5 mg — never .5 mg.', 'ضع صفراً قبل الفاصلة دائماً: 0.5 ملغم وليس .5 ملغم.'),
      L('Never a trailing zero: 5 mg — never 5.0 mg.', 'لا تضع صفراً بعد الفاصلة: 5 ملغم وليس 5.0 ملغم.'),
      L('Write mcg, not µg, and check mg vs mcg on every order.', 'اكتب mcg وليس µg، وتحقق من الملغم مقابل الميكروغرام في كل وصفة.'),
      L('Sense-check: is the dose plausible for this weight? If not, recalculate before giving.', 'راجع منطقية الجرعة لهذا الوزن، وإن بدت غير منطقية فأعد الحساب قبل الإعطاء.'),
    ], ex: [L('“.5 mg” read as “5 mg” = 10 times the intended dose', '«.5 ملغم» تُقرأ «5 ملغم» = عشرة أضعاف الجرعة المقصودة')] },
    { icon: 'alert', c: '#b0281f', h: L('Code & resuscitation dosing', 'جرعات الإنعاش (الكود)'), code: true, pts: [
      L('Prepare a weight-based code dose sheet for every admitted child; if weight is unknown, use a length-based tape.', 'جهّز ورقة جرعات الإنعاش حسب الوزن لكل طفل منوّم، وإن لم يُعرف الوزن فاستخدم شريط القياس حسب الطول.'),
      L('Epinephrine IV/IO (PALS 2025): 0.01 mg/kg = 0.1 mL/kg of 0.1 mg/mL, max 1 mg, every 3–5 min.', 'الإبينفرين وريدياً/داخل العظم (PALS 2025): 0.01 ملغم/كغم = 0.1 مل/كغم من تركيز 0.1 ملغم/مل، بحد أقصى 1 ملغم، كل 3–5 دقائق.'),
      L('Shockable rhythm: amiodarone 5 mg/kg or lidocaine 1 mg/kg (PALS 2025).', 'النظم القابل للصدمة: أميودارون 5 ملغم/كغم أو ليدوكايين 1 ملغم/كغم (PALS 2025).'),
      L('Closed-loop: state drug, dose in mg and volume in mL, and concentration; the giver reads it back.', 'تواصل مغلق: اذكر الدواء والجرعة بالملغم والحجم بالمل والتركيز، ويعيدها من يعطي الدواء.'),
    ], ex: [L('12 kg → 0.12 mg = 1.2 mL of 0.1 mg/mL', '12 كغم ← 0.12 ملغم = 1.2 مل من تركيز 0.1 ملغم/مل')] },
    { icon: 'drop', c: '#6b5bd2', h: L('Weaning & withdrawal', 'سحب المهدئات والانسحاب'), pts: [
      L('Prolonged opioid, benzodiazepine or alpha-2 agonist infusions can cause iatrogenic withdrawal syndrome (IWS) if stopped abruptly.', 'قد يسبب الإيقاف المفاجئ لمحاليل الأفيونات أو البنزوديازيبينات أو ناهضات ألفا-2 بعد استخدام طويل متلازمة انسحاب علاجية المنشأ.'),
      L('Screen with WAT-1 or SOS; consider routine screening after 3–5 days when doses are high (PANDEM 2022).', 'قيّم باستخدام WAT-1 أو SOS، وفكّر في التقييم الروتيني بعد 3–5 أيام عند الجرعات العالية (PANDEM 2022).'),
      L('WAT-1 score ≥ 3 suggests withdrawal.', 'درجة WAT-1 من 3 فأكثر تشير إلى الانسحاب.'),
      L('Wean with a standardized institutional protocol; treat IWS with replacement from the same drug class.', 'اسحب الدواء تدريجياً وفق بروتوكول معتمد في منشأتك، وعالج الانسحاب بدواء بديل من الفئة نفسها.'),
      L('Signs: agitation, tremor, sweating, vomiting, diarrhea, fever, poor sleep; with alpha-2 agonists, rebound hypertension or tachycardia.', 'العلامات: هياج ورعشة وتعرق وقيء وإسهال وحمى وقلة نوم، ومع ناهضات ألفا-2 ارتفاع ضغط أو تسارع قلب ارتدادي.'),
    ] },
    { icon: 'shield', c: '#cd2556', h: L('High-alert medicines', 'الأدوية عالية الخطورة'), pts: [
      L('Insulin, opioids, concentrated electrolytes (e.g. potassium chloride), heparin, chemotherapy and sedatives.', 'الإنسولين والأفيونات والإلكتروليتات المركزة (مثل كلوريد البوتاسيوم) والهيبارين والعلاج الكيميائي والمهدئات.'),
      L('Independent double check: the second person calculates without seeing the first result.', 'التحقق المزدوج المستقل: يحسب الشخص الثاني دون أن يرى نتيجة الأول.'),
      L('Use oral syringes for oral liquids so they cannot connect to IV lines.', 'استخدم المحاقن الفموية للسوائل الفموية حتى لا تُوصل بالخطوط الوريدية.'),
    ] },
    { icon: 'baby', c: '#3a9a57', h: L('Neonates', 'حديثو الولادة'), pts: [
      L('Postmenstrual age (PMA) = gestational age + postnatal age. Many neonatal doses and intervals depend on it.', 'العمر بعد آخر دورة (PMA) = عمر الحمل + العمر بعد الولادة، وتعتمد عليه كثير من جرعات حديثي الولادة وفتراتها.'),
      L('Immature kidneys and liver mean longer intervals for many drugs.', 'عدم نضج الكلى والكبد يعني فترات أطول بين الجرعات لكثير من الأدوية.'),
      L('Watch excipients such as benzyl alcohol and propylene glycol.', 'انتبه للسواغات مثل كحول البنزيل والبروبيلين جلايكول.'),
    ] },
    { icon: 'kidney', c: '#6b5bd2', h: L('Kidney function', 'وظائف الكلى'), pts: [
      L('Bedside Schwartz: eGFR = 0.413 × height (cm) ÷ SCr (mg/dL).', 'معادلة Schwartz: eGFR = 0.413 × الطول (سم) ÷ الكرياتينين (ملغم/دل).'),
      L('Adjust doses and intervals using a pediatric reference.', 'عدّل الجرعات والفترات بالرجوع إلى مرجع خاص بالأطفال.'),
    ] },
    { icon: 'users', c: '#3a9a57', h: L('Caregiver counselling', 'تثقيف مقدمي الرعاية'), pts: [
      L('Give doses in mL with an oral syringe — not a kitchen spoon.', 'حدد الجرعة بالمل مع محقنة فموية، وليس ملعقة المطبخ.'),
      L('Show how to measure, then ask them to show it back (teach-back).', 'وضّح طريقة القياس ثم اطلب منهم إعادتها أمامك.'),
      L('Give a simple written schedule and keep medicines out of reach.', 'قدّم جدولاً مكتوباً بسيطاً واحفظ الأدوية بعيداً عن متناول الأطفال.'),
    ] },
  ];
  function vials() {
    return '<div class="vials"><div class="vial ok"><b dir="ltr">0.1 mg/mL</b><span>' + t(L('IV/IO in cardiac arrest', 'وريدياً/داخل العظم في توقف القلب')) + '</span></div>' +
      '<div class="vial no"><b dir="ltr">1 mg/mL</b><span>' + t(L('10× stronger — not for IV push in arrest', 'أقوى بعشر مرات — لا يُعطى دفعة وريدية في توقف القلب')) + '</span></div></div>';
  }
  page('safety', 'home', L('Medication Safety', 'سلامة الأدوية'), function () {
    return '<div class="chk5"><div class="chk5h">' + ic('check') + t(L('Before every pediatric dose', 'قبل كل جرعة للأطفال')) + '</div><ol>' +
      checks5.map(function (c) { return '<li>' + t(c) + '</li>'; }).join('') + '</ol></div>' +
      '<div class="sgrid">' + safety.map(function (x, i) {
      return '<details class="scard' + (x.code ? ' code' : '') + '"' + (i === 0 || x.code ? ' open' : '') + '><summary><span class="si" style="--c:' + x.c + '">' + ic(x.icon) + '</span><b>' + t(x.h) + '</b>' + ic('down', 'sv') + '</summary>' +
        (x.code ? vials() : '') +
        '<ul class="ticks">' + x.pts.map(function (p) { return '<li>' + ic('check') + '<span>' + t(p) + '</span></li>'; }).join('') + '</ul>' +
        (x.fx ? '<div class="fx">' + t(x.fx) + '</div>' : '') +
        (x.ex ? '<div class="ex"><span>' + t(L('Worked example', 'مثال محلول')) + '</span>' + x.ex.map(function (e) { return '<div>' + t(e) + '</div>'; }).join('') + '</div>' : '') + '</details>';
    }).join('') + '</div>' +
    '<div class="h2">' + t(L('Sources', 'المصادر')) + '</div><div class="rows">' +
      row('https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-PALS-CA-250123.pdf', 'doc', 'AHA · PALS 2025 Cardiac Arrest Algorithm') +
      row('https://sccm.org/pandem', 'doc', 'SCCM · PANDEM 2022 (sedation & withdrawal)') +
      row('https://pmc.ncbi.nlm.nih.gov/articles/PMC6027974/', 'doc', 'ASHP–PPAG Pediatric Pharmacy Services Guidelines') +
      row('https://www.ashp.org/pharmacy-practice/resource-centers/clinical-pharmacy-resources/pediatrics/articles-and-guidelines/medication-safety', 'doc', 'ASHP · Pediatric Medication Safety') +
    '</div><p class="hint">' + t(L('Educational only · “Drug X” examples are illustrative · always follow your institution’s protocols and code sheets.', 'للتعليم فقط · أمثلة «دواء س» توضيحية · اتبع دائماً بروتوكولات منشأتك وأوراق جرعات الإنعاش.')) + '</p>';
  });

  /* STAY CONNECTED = mailing list */
  page('connect', 'home', L('Join the Mailing List', 'انضم إلى القائمة البريدية'), function () {
    function pills(n, a) { return '<div class="pills">' + a.map(function (o) { return '<label class="pill"><input type="checkbox" name="' + n + '" value="' + esc(o.en) + '"><span>' + t(o) + '</span></label>'; }).join('') + '</div>'; }
    return '<form id="su" novalidate>' +
      '<label class="field"><span>' + t(L('Full name', 'الاسم الكامل')) + ' <span class="req">*</span></span><input name="name" type="text" autocomplete="name" maxlength="100"></label>' +
      '<label class="field"><span>' + t(L('Email', 'البريد الإلكتروني')) + ' <span class="req">*</span></span><input name="email" type="email" autocomplete="email" maxlength="120" dir="ltr"></label>' +
      '<label class="field"><span>' + t(L('Affiliation', 'جهة الانتساب')) + ' <span class="req">*</span></span><input name="affiliation" type="text" maxlength="120" placeholder="' + t(L('University or hospital', 'الجامعة أو المستشفى')) + '"></label>' +
      '<label class="field"><span>' + t(L('Level', 'المستوى')) + '</span><select name="level"><option value="">—</option>' + PSN.levels.map(function (l) { return '<option value="' + esc(l.en) + '">' + t(l) + '</option>'; }).join('') + '</select></label>' +
      '<div class="field"><span>' + t(L('Interests', 'الاهتمامات')) + '</span>' + pills('interests', PSN.interests) + '</div>' +
      '<div class="field"><span>' + t(L('What do you want from PSN?', 'ماذا تريد من الشبكة؟')) + '</span>' + pills('wants', PSN.wants) + '</div>' +
      '<label class="field"><span>' + t(L('Suggestions', 'اقتراحات')) + '</span><textarea name="comments" maxlength="500"></textarea></label>' +
      '<input name="website" type="text" tabindex="-1" autocomplete="off" class="sr" aria-hidden="true">' +
      '<label class="consent"><input name="consent" type="checkbox"><span>' + t(L('I agree to be contacted by SSCP Pediatric PSN.', 'أوافق على تواصل شبكة صيدلة الأطفال معي.')) + '</span></label>' +
      '<button class="btn" type="submit">' + ic('send') + t(L('Join', 'انضمام')) + '</button><div id="su-m"></div></form>';
  }, function () {
    var f = $('#su'), m = $('#su-m');
    function say(ok, x) { m.className = 'msg ' + (ok ? 'ok' : 'err'); m.textContent = x; }
    f.onsubmit = function (e) {
      e.preventDefault(); if (f.website.value) return;
      var name = f.name.value.trim(), email = f.email.value.trim(), aff = f.affiliation.value.trim();
      if (!name || !aff || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say(false, t(L('Please add your name, email and affiliation.', 'يرجى إدخال الاسم والبريد وجهة الانتساب.')));
      if (!f.consent.checked) return say(false, t(L('Please tick the consent box.', 'يرجى الموافقة للمتابعة.')));
      if (!PSN.config.signupEndpoint) return say(false, t(L('Sign-up opens soon. Follow @SSCPpedspsn meanwhile.', 'سيُفتح التسجيل قريباً. تابع @SSCPpedspsn.')));
      function v(n) { return $$('#su input[name=' + n + ']:checked').map(function (x) { return x.value; }).join('; '); }
      var b = f.querySelector('[type=submit]'); b.disabled = true;
      fetch(PSN.config.signupEndpoint, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ name: name, email: email, affiliation: aff, level: f.level.value, interests: v('interests'), wants: v('wants'), comments: f.comments.value.trim(), lang: lang }) })
        .then(function () { f.outerHTML = '<div class="done-box"><div class="ok">' + ic('check') + '</div><p class="h" style="justify-content:center">' + t(L('You’re on the list!', 'تم تسجيلك!')) + '</p><a class="btn navy" href="#">' + t(L('Back to home', 'العودة للرئيسية')) + '</a></div>'; })
        .catch(function () { b.disabled = false; say(false, t(L('Could not send. Try again.', 'تعذّر الإرسال، حاول مجدداً.'))); });
    };
  });

  /* ---------- render ---------- */
  var navItems = [['', L('Home', 'الرئيسية')], ['roadmap', L('Career Roadmap', 'المسار المهني')], ['residency', L('Residency & Training', 'الإقامة والتدريب')], ['resources', L('Clinical Resources', 'المصادر العلمية')], ['safety', L('Medication Safety', 'سلامة الأدوية')]];
  function lockup(cls) {
    return '<a class="lockup ' + (cls || '') + '" href="#" aria-label="SSCP · Pediatric PSN"><img class="mark" src="img/sscp-mark.png" alt="SSCP" width="369" height="120"><span class="lk-t"><b>Saudi Society of Clinical Pharmacy</b><b class="ar" lang="ar" dir="rtl">الجمعية السعودية للصيدلة الإكلينيكية</b><span class="psn">Pediatric PSN<img src="img/psn-kids.png" alt="" width="198" height="40"></span></span></a>';
  }
  function topLevel(id) { return id.split('/')[0] === 'ksa' || id === 'usa' ? 'residency' : id.split('/')[0]; }
  function render() {
    var id = decodeURIComponent((location.hash || '').replace(/^#\/?/, '')) || 'home';
    if (!pages[id]) id = 'home';
    var p = pages[id], home = id === 'home', top = home ? '' : topLevel(id);
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = (home ? '' : p.title[lang] + ' · ') + 'Pediatric PSN';

    var header = '<header class="hdr">' + lockup() +
      '<nav class="dnav" aria-label="Main">' + navItems.map(function (n) { return '<a href="#' + n[0] + '"' + (top === n[0] ? ' class="on" aria-current="page"' : '') + '>' + t(n[1]) + '</a>'; }).join('') + '</nav>' +
      '<button class="langp" type="button" id="lang">' + ic('globe') + '<span>' + (lang === 'ar' ? 'English' : 'العربية') + '</span></button>' +
      '<button class="burger" type="button" id="burger" aria-label="' + t(L('Menu', 'القائمة')) + '" aria-expanded="false" aria-controls="drawer">' + ic('menu') + '</button></header>';

    var drawer = '<div class="drawer" id="drawer" hidden><div class="dr-in"><div class="dr-top"><b>' + t(L('Menu', 'القائمة')) + '</b><button class="burger" type="button" id="dr-x" aria-label="' + t(L('Close', 'إغلاق')) + '">' + ic('close') + '</button></div>' +
      navItems.concat([['ksa/dates', L('Application dates', 'مواعيد التقديم')], ['connect', L('Join the mailing list', 'انضم إلى القائمة البريدية')]]).map(function (n) { return '<a href="#' + n[0] + '">' + t(n[1]) + ic('chev', 'end chev') + '</a>'; }).join('') +
      '<a href="' + PSN.config.psnX + '" target="_blank" rel="noopener noreferrer">' + ic('x') + ' ' + PSN.config.psnHandle + '</a></div></div>';

    var body = home ? p.render()
      : '<div class="pg"><a class="crumb" href="#' + (p.parent === 'home' ? '' : p.parent) + '">' + ic('back') + '<span>' + t(p.parent === 'home' ? L('Home', 'الرئيسية') : pages[p.parent].title) + '</span></a>' +
        '<h1 class="pt">' + t(p.title) + '</h1><span class="rule"></span><div class="card view">' + p.render() + '</div></div>';

    var footer = '<footer class="ftr2"><div class="f2-in"><a href="#" class="f2-logo" aria-label="SSCP"><img src="img/sscp-pediatric-psn-logo.webp" alt="Saudi Society of Clinical Pharmacy — Pediatric PSN" width="870" height="449"></a>' +
      '<a class="f2-x" href="' + PSN.config.psnX + '" target="_blank" rel="noopener noreferrer"><span class="f2-xi">' + ic('x') + '</span><span class="f2-xt"><small>' + t(L('Follow us on X', 'تابعنا على X')) + '</small><b dir="ltr">' + PSN.config.psnHandle + '</b></span></a></div>' +
      '<div class="f2-bot">' + t(L('SSCP Pediatric Pharmacy Specialty Network · Educational use only', 'شبكة صيدلة الأطفال · الجمعية السعودية للصيدلة الإكلينيكية · للاستخدام التعليمي فقط')) + '</div></footer>';

    $('#app').innerHTML = header + drawer + '<main class="' + (home ? 'home' : 'inner') + '">' + body + '</main>' + footer;

    $('#lang').onclick = function () { lang = lang === 'ar' ? 'en' : 'ar'; store.set('psn-lang', lang); render(); };
    var dr = $('#drawer'), bg = $('#burger');
    bg.onclick = function () { dr.hidden = false; bg.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; };
    function closeDr() { dr.hidden = true; bg.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
    $('#dr-x').onclick = closeDr;
    dr.onclick = function (e) { if (e.target === dr || e.target.closest('a')) closeDr(); };
    if (p.init) p.init();
  }
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });
  render();
})();
