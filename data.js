/* =====================================================================
   PSN Pediatric Pharmacy Career Toolkit — ALL CONTENT LIVES HERE
   Edit this file to update text, links, dates and webinars.
   Every text has an English (en) and Arabic (ar) version.
   ===================================================================== */

var PSN = {};

/* ---------- 1. Settings ---------- */
PSN.config = {
  // Google Apps Script web-app URL that saves sign-ups to a Google Sheet.
  // See README.md → "Connecting the sign-up form". Leave '' until ready.
  signupEndpoint: 'https://script.google.com/macros/s/AKfycbyKl9W0_st38GFgz2BSCaxR3FLzPHwrWP2ARg_Fl-NxwnuzrIO0SivsNaauu0IJSt4N1A/exec',
  lastReviewed: '2026-12-04',
  psnX: 'https://x.com/SSCPpedspsn',
  psnHandle: '@SSCPpedspsn',
};

/* ---------- 2. Home tiles (order = order on the home screen) ---------- */
PSN.tiles = [
  { id: 'roadmap',       icon: 'map',      color: '#4C9C4A', en: 'Your Roadmap',                 ar: 'خارطة طريقك' },
  { id: 'residency',     icon: 'steps',    color: '#222B64', en: 'Residency: What You Need',     ar: 'الإقامة: ماذا تحتاج' },
  { id: 'periods',       icon: 'calendar', color: '#CD2556', en: 'Application Periods',          ar: 'مواعيد التقديم' },
  { id: 'calculator',    icon: 'calc',     color: '#3E9BD6', en: 'SCFHS Score Calculator',       ar: 'حاسبة نقاط الهيئة' },
  { id: 'checklist',     icon: 'check',    color: '#379C94', en: 'Application Checklist',        ar: 'قائمة الاستعداد للتقديم' },
  { id: 'portfolio',     icon: 'folder',   color: '#F2AC12', en: 'Build Your Portfolio',         ar: 'بناء ملفك المهني' },
  { id: 'international', icon: 'globe',    color: '#6B5BD2', en: 'International Options',        ar: 'الخيارات الدولية' },
  { id: 'guidelines',    icon: 'book',     color: '#222B64', en: 'Guidelines & Resources',       ar: 'الإرشادات والمصادر' },
  { id: 'safety',        icon: 'shield',   color: '#CD2556', en: 'Dosing & Medication Safety',   ar: 'الجرعات وسلامة الأدوية' },
  { id: 'research',      icon: 'flask',    color: '#379C94', en: 'Research & Development',       ar: 'البحث والتطوير المهني' },
  { id: 'webinars',      icon: 'video',    color: '#4C9C4A', en: 'Webinars & Membership',        ar: 'الندوات والعضوية' },
  { id: 'signup',        icon: 'user',     color: '#F2AC12', en: 'Join the PSN Mailing List',    ar: 'سجّل اهتمامك بالشبكة' },
];

/* ---------- 3. Roadmap ---------- */
PSN.roadmap = [
  { en: 'PharmD / BPharm', ar: 'بكالوريوس أو دكتور صيدلة', when: { en: 'University', ar: 'الجامعة' },
    tip: { en: 'Build GPA, try pediatric electives, join research early.', ar: 'ارفع معدلك، وجرّب التدريب الاختياري في الأطفال، وابدأ البحث مبكراً.' } },
  { en: 'Internship year', ar: 'سنة الامتياز', when: { en: '1 year', ar: 'سنة' },
    tip: { en: 'Choose pediatric / NICU / PICU rotations and ask for a letter.', ar: 'اختر دورات الأطفال وحديثي الولادة والعناية المركزة واطلب خطاب توصية.' } },
  { en: 'SPLE licensure exam', ar: 'اختبار الترخيص السعودي (SPLE)', when: { en: 'Before applying', ar: 'قبل التقديم' },
    tip: { en: 'Your score is 55% of the SCFHS matching score.', ar: 'درجتك تمثل 55% من نقاط المفاضلة في الهيئة.' } },
  { en: 'General residency (Clinical Pharmacy Diploma / PGY1)', ar: 'الإقامة العامة: دبلوم الصيدلة السريرية أو PGY1', when: { en: '≈ 2 years', ar: 'نحو سنتين' },
    tip: { en: 'Pass the final written and clinical exams.', ar: 'اجتز الاختبارات النهائية التحريرية والسريرية.' } },
  { en: 'Pediatric specialty (Saudi Board / PGY2)', ar: 'تخصص الأطفال: البورد السعودي أو PGY2', when: { en: '≈ 1 year', ar: 'نحو سنة' },
    tip: { en: 'Applications open mid-year; training starts in January.', ar: 'يفتح التقديم منتصف العام ويبدأ التدريب في يناير.' } },
  { en: 'Pediatric clinical pharmacist', ar: 'صيدلي إكلينيكي للأطفال', when: { en: 'Career', ar: 'المسيرة المهنية' },
    tip: { en: 'Board certification (e.g. BCPPS), teaching, leadership.', ar: 'شهادات البورد (مثل BCPPS)، والتدريس، والقيادة.' } },
];
PSN.roadmapTracks = [
  { icon: 'flask', en: 'Research', ar: 'البحث العلمي', text: { en: 'Case reports → posters → publications', ar: 'تقارير الحالات ← الملصقات العلمية ← النشر' } },
  { icon: 'star', en: 'Professional development', ar: 'التطوير المهني', text: { en: 'Webinars, conferences, volunteering, leadership', ar: 'الندوات والمؤتمرات والتطوع والقيادة' } },
  { icon: 'user', en: 'Networking', ar: 'التواصل المهني', text: { en: 'Follow PSN, meet preceptors, find mentors', ar: 'تابع الشبكة، وتعرّف على المدربين، وابحث عن مرشدين' } },
];

/* ---------- 4. Residency: exact requirements & steps ---------- */
PSN.requirements = [
  { en: 'Bachelor’s degree in pharmacy (PharmD or BPharm) from a Saudi university or a recognised equivalent', ar: 'درجة البكالوريوس في الصيدلة (دكتور صيدلة أو بكالوريوس) من جامعة سعودية أو ما يعادلها من جامعة معترف بها' },
  { en: 'Internship-year completion certificate', ar: 'شهادة إتمام سنة الامتياز' },
  { en: 'Academic record (transcript) showing your GPA — if your certificate has no GPA, an official GPA statement must be submitted during the application period', ar: 'السجل الأكاديمي متضمناً المعدل، وإن لم تتضمن الشهادة معدلاً فيجب تقديم إفادة رسمية بالمعدل خلال فترة التقديم' },
  { en: 'Medical fitness', ar: 'اللياقة الطبية' },
  { en: 'A pass in the Saudi Pharmacist Licensure Exam (SPLE) — results are valid for 5 years', ar: 'اجتياز اختبار الترخيص السعودي للصيادلة (SPLE)، والنتيجة صالحة لمدة 5 سنوات' },
  { en: 'Valid SCFHS professional classification (needed at registration)', ar: 'تصنيف مهني ساري لدى الهيئة (مطلوب عند التسجيل)' },
];
PSN.steps = [
  { en: 'Create your account and choose preferences', ar: 'أنشئ حسابك واختر رغباتك',
    d: { en: 'Apply through the SCFHS matching portal during the announced period. Choose specialty and city preferences.', ar: 'قدّم عبر بوابة المفاضلة في الهيئة خلال الفترة المعلنة، واختر التخصص والمدينة حسب الأفضلية.' } },
  { en: 'Build your portfolio and submit', ar: 'ابنِ ملفك وأرسل الطلب',
    d: { en: 'Your data is pulled from Mumaris+. Upload portfolio evidence. Your SPLE score is read automatically.', ar: 'تُسحب بياناتك من ممارس بلس، ثم ارفع شواهد ملفك. تُقرأ درجة SPLE تلقائياً.' } },
  { en: 'Get your aggregate score', ar: 'احصل على مجموع نقاطك',
    d: { en: '55% licensure exam + 30% GPA + 15% portfolio. Try the calculator tile.', ar: '55% اختبار الترخيص + 30% المعدل + 15% الملف المهني. جرّب الحاسبة.' } },
  { en: 'Nomination and interviews', ar: 'الترشيح والمقابلات',
    d: { en: 'Nominated applicants are invited to interviews at training centres.', ar: 'يُدعى المرشحون إلى المقابلات في المراكز التدريبية.' } },
  { en: 'Rank your centres → matching results', ar: 'رتّب المراكز ← نتائج المطابقة',
    d: { en: 'Submit your rank order list before the deadline; results are announced by SCFHS.', ar: 'أرسل ترتيب رغباتك قبل الموعد النهائي، ثم تُعلن الهيئة النتائج.' } },
  { en: 'Register', ar: 'التسجيل',
    d: { en: 'Pay the annual training fee, have a valid classification and upload your sponsorship letter.', ar: 'سدّد رسوم التدريب السنوية، وتأكد من سريان تصنيفك، وارفع خطاب الجهة الراعية.' } },
  { en: 'Train → final exams → pediatric specialty', ar: 'التدريب ← الاختبارات النهائية ← تخصص الأطفال',
    d: { en: 'After the diploma, apply to the clinical pharmacy main specialty (pediatrics).', ar: 'بعد الدبلوم، قدّم على الاختصاص الرئيس للصيدلة السريرية (الأطفال).' } },
];
PSN.pedsEligibility = [
  { en: 'Second-year (final-year) Clinical Pharmacy Diploma trainee', ar: 'متدرب في السنة الثانية (الأخيرة) من دبلوم الصيدلة السريرية' },
  { en: 'Holder of an SCFHS Clinical Pharmacy Diploma', ar: 'حاصل على دبلوم الصيدلة السريرية من الهيئة' },
  { en: 'ASHP-accredited residency graduate who completed qualification recognition and exam requirements', ar: 'خريج إقامة معتمدة من ASHP استوفى متطلبات معادلة المؤهل والاختبارات' },
  { en: 'Clinical pharmacy master’s holder who completed qualification recognition and exam requirements', ar: 'حاصل على ماجستير الصيدلة السريرية استوفى متطلبات معادلة المؤهل والاختبارات' },
  { en: 'Must pass the Diploma’s final written and clinical exams to be accepted', ar: 'يُشترط للقبول اجتياز الاختبارات النهائية التحريرية والسريرية للدبلوم' },
];
PSN.residencyLinks = [
  { en: 'SCFHS – Saudi Board & Diploma requirements', ar: 'الهيئة – متطلبات البورد والدبلوم', url: 'https://eservices.scfhs.org.sa/en/applying-postgraduate-programs' },
  { en: 'SCFHS – Matching booklet 2026 (PDF)', ar: 'الهيئة – دليل المطابقة 2026', url: 'https://scfhs.org.sa/sites/default/files/2025-12/Saudi%20Board%20Major%20specialty%20and%20diploma%20programs%20Matching%202026-EN%202.pdf' },
  { en: 'SCFHS – Apply: Clinical Pharmacy main specialty', ar: 'الهيئة – التقديم على الاختصاص الرئيس للصيدلة السريرية', url: 'https://scfhs.org.sa/en/node/2003' },
  { en: 'SCFHS – Pediatric clinical pharmacy final written exam blueprint', ar: 'الهيئة – مخطط الاختبار التحريري النهائي لصيدلة الأطفال', url: 'https://www.scfhs.org.sa/sites/default/files/2025-05/Saudi%20Fellowship%20Final%20Examination-Pediatric%20Clinical%20Pharmacy%2024-27.pdf' },
  { en: 'SCFHS – Pediatric clinical pharmacy final clinical exam blueprint', ar: 'الهيئة – مخطط الاختبار السريري النهائي لصيدلة الأطفال', url: 'https://eservices.scfhs.org.sa/sites/default/files/2024-06/Clinical%20Pharmacy%20Pediatric%20Final%20Clinical%20Exam%20Blueprint%2024%20-%2027.pdf' },
  { en: 'SCFHS – Clinical Pharmacy curriculum (PDF)', ar: 'الهيئة – منهج الصيدلة السريرية', url: 'https://www.scfhs.org.sa/sites/default/files/2025-11/Clinical%20Pharmacy%20sep25.pdf' },
  { en: 'SCFHS – Postgraduate programs directory', ar: 'الهيئة – دليل برامج الدراسات العليا', url: 'https://scfhs.org.sa/en/postgraduate-programs-table' },
];
PSN.centres = [
  { en: 'King Fahad Medical City – Pediatric Pharmacy Specialty (1 year)', ar: 'مدينة الملك فهد الطبية – تخصص صيدلة الأطفال (سنة)', url: 'https://www.kfmc.med.sa/EN/ATS/Pages/Health-Training.aspx' },
  { en: 'King Saud University Medical City – Clinical Pharmacy Residency', ar: 'المدينة الطبية بجامعة الملك سعود – الإقامة في الصيدلة السريرية', url: 'https://pharmacy.ksu.edu.sa/en/node/2957' },
  { en: 'KFSH&RC Riyadh – PGY1 Pharmacy Residency', ar: 'مستشفى الملك فيصل التخصصي بالرياض – PGY1', url: 'https://www.kfshrc.edu.sa/en/education/postgraduate-medical-education/postgraduate-residencies/pharmacy-residency-program-pgy1---riyadh' },
  { en: 'KFSH&RC Riyadh – PGY2 programs', ar: 'مستشفى الملك فيصل التخصصي بالرياض – PGY2', url: 'https://www.kfshrc.edu.sa/en/education/postgraduate-medical-education/postgraduate-residencies/pharmacy-residency-program-pgy2---riyadh' },
  { en: 'KFSH&RC Jeddah – PGY1 Pharmacy Residency', ar: 'مستشفى الملك فيصل التخصصي بجدة – PGY1', url: 'https://www.kfshrc.edu.sa/en/education/postgraduate-medical-education/postgraduate-residencies/pharmacy-residency-program-pgy1--jeddah' },
  { en: 'Johns Hopkins Aramco Healthcare – Pharmacy Residency', ar: 'جونز هوبكنز أرامكو – الإقامة الصيدلانية', url: 'https://www.jhah.com/en/careers/residencies-and-training/pharmacy-residency-program' },
];

/* ---------- 5. Application periods ---------- */
// Update after every SCFHS announcement. status: 'closed' | 'open' | 'expected'
PSN.periods = [
  {
    status: 'expected',
    title: { en: 'Clinical Pharmacy Diploma (general residency) – 2027 cycle', ar: 'دبلوم الصيدلة السريرية (الإقامة العامة) – دورة 2027' },
    note: { en: 'Not announced yet. Based on last year, expect the portal to open in early January with a short window (about 2 weeks).', ar: 'لم يُعلن بعد. بناءً على العام الماضي، يُتوقع فتح البوابة مطلع يناير لفترة قصيرة (نحو أسبوعين).' },
    rows: [],
  },
  {
    status: 'closed',
    title: { en: 'Clinical Pharmacy Diploma – 2026 cycle (for reference)', ar: 'دبلوم الصيدلة السريرية – دورة 2026 (للاسترشاد)' },
    rows: [
      { d: '2026-01-12', en: 'Portal opened', ar: 'فتح بوابة التقديم' },
      { d: '2026-01-28', en: 'Last day to apply', ar: 'آخر موعد للتقديم' },
      { d: '2026-04-05', en: 'Portfolio and final scores announced', ar: 'إعلان درجة التحكيم والدرجة النهائية' },
      { d: '2026-04-26', en: 'Interview nominees announced', ar: 'إعلان المرشحين للمقابلات' },
      { d: '2026-04-29', d2: '2026-05-18', en: 'Interviews and ranking', ar: 'المقابلات وترتيب الرغبات' },
    ],
  },
  {
    status: 'closed',
    title: { en: 'Clinical Pharmacy main specialty (incl. pediatrics) – 2027 cycle', ar: 'الاختصاص الرئيس للصيدلة السريرية (ومنه الأطفال) – دورة 2027' },
    rows: [
      { d: '2026-07-06', en: 'Portal opened', ar: 'فتح بوابة التقديم' },
      { d: '2026-07-23', en: 'Last day to apply', ar: 'آخر موعد للتقديم' },
      { d: '2026-08-03', d2: '2026-09-03', en: 'Interviews; rank list deadline 3 Sep', ar: 'المقابلات، وآخر موعد لترتيب الرغبات 3 سبتمبر' },
      { d: '2026-11-16', en: 'Results announced', ar: 'إعلان النتائج' },
      { d: '2027-01-01', en: 'Training starts', ar: 'بدء التدريب' },
    ],
  },
  {
    status: 'expected',
    title: { en: 'Clinical Pharmacy main specialty – 2028 cycle', ar: 'الاختصاص الرئيس للصيدلة السريرية – دورة 2028' },
    note: { en: 'Not announced yet. Based on the 2027 cycle, expect applications around July 2027.', ar: 'لم يُعلن بعد. بناءً على دورة 2027، يُتوقع التقديم نحو يوليو 2027.' },
    rows: [],
  },
];

/* ---------- 6. Calculator (SCFHS 2026 matching booklet) ---------- */
PSN.portfolioItems = [
  { id: 'pub', pts: 5, en: 'Peer-reviewed research publication', ar: 'بحث منشور في مجلة محكّمة' },
  { id: 'deg', pts: 3, en: 'Health-related postgraduate degree (diploma, master’s or PhD; ≥ 1 academic year, within the last 5 years)', ar: 'درجة دراسات عليا صحية (دبلوم أو ماجستير أو دكتوراه، لا تقل عن سنة دراسية، خلال آخر 5 سنوات)' },
  { id: 'vol', pts: 2, en: 'Public or community healthcare volunteering', ar: 'تطوع صحي عام أو مجتمعي' },
  { id: 'exp', pts: 3, en: 'Clinical experience in your first-preference specialty (≥ 6 months after internship, supervised)', ar: 'خبرة سريرية في تخصص الرغبة الأولى (6 أشهر على الأقل بعد الامتياز وتحت إشراف)' },
  { id: 'job', pts: 2, en: 'Employment at a healthcare institution', ar: 'العمل في منشأة صحية' },
];

/* ---------- 7. Application checklist ---------- */
PSN.checklist = [
  { en: 'Before applying', ar: 'قبل التقديم', items: [
    { en: 'Pass the SPLE (valid for 5 years)', ar: 'اجتياز اختبار SPLE (صالح 5 سنوات)' },
    { en: 'Get your internship completion certificate', ar: 'استلام شهادة إتمام الامتياز' },
    { en: 'Get your official transcript / GPA statement', ar: 'استلام السجل الأكاديمي أو إفادة المعدل' },
    { en: 'Update your data on Mumaris+ and SCFHS classification', ar: 'تحديث بياناتك في ممارس بلس والتصنيف المهني' },
    { en: 'Complete medical fitness', ar: 'إنهاء اللياقة الطبية' },
  ]},
  { en: 'Portfolio evidence', ar: 'شواهد الملف المهني', items: [
    { en: 'Publication(s) with DOI / journal link', ar: 'الأبحاث المنشورة مع رابط المجلة أو DOI' },
    { en: 'Volunteering certificates', ar: 'شهادات التطوع' },
    { en: 'Clinical experience letter (≥ 6 months, supervised)', ar: 'خطاب الخبرة السريرية (6 أشهر على الأقل وتحت إشراف)' },
    { en: 'Employment letter (if applicable)', ar: 'خطاب العمل (إن وجد)' },
    { en: 'Postgraduate degree certificate (if applicable)', ar: 'شهادة الدراسات العليا (إن وجدت)' },
  ]},
  { en: 'Application', ar: 'التقديم', items: [
    { en: 'Note the opening and closing dates', ar: 'تدوين موعد فتح التقديم وإغلاقه' },
    { en: 'Decide your specialty and city preferences', ar: 'تحديد رغباتك في التخصص والمدينة' },
    { en: 'Submit and review your application before the deadline', ar: 'إرسال الطلب ومراجعته قبل الموعد النهائي' },
    { en: 'Check your portfolio score and request re-evaluation if needed (2 days)', ar: 'مراجعة درجة الملف وطلب إعادة التقييم عند الحاجة (خلال يومين)' },
  ]},
  { en: 'Interview & registration', ar: 'المقابلة والتسجيل', items: [
    { en: 'Prepare a 5-minute clinical case presentation', ar: 'تجهيز عرض حالة سريرية لمدة 5 دقائق' },
    { en: 'Prepare “why pediatrics?” and behavioural answers', ar: 'تجهيز إجابة "لماذا الأطفال؟" والأسئلة السلوكية' },
    { en: 'Submit your rank order list on time', ar: 'إرسال ترتيب الرغبات في موعده' },
    { en: 'Pay fees and upload your sponsorship letter', ar: 'سداد الرسوم ورفع خطاب الجهة الراعية' },
  ]},
];

/* ---------- 8. Portfolio guidance ---------- */
PSN.portfolioTips = [
  { icon: 'flask', en: 'Publish (5 points)', ar: 'انشر بحثاً (5 نقاط)',
    d: { en: 'Join a faculty or hospital project early. A case report or a retrospective study can reach a peer-reviewed journal before graduation.', ar: 'انضم مبكراً إلى مشروع مع عضو هيئة تدريس أو مستشفى، فقد يُنشر تقرير حالة أو دراسة استعادية قبل التخرج.' } },
  { icon: 'star', en: 'Volunteer (2 points)', ar: 'تطوّع (نقطتان)',
    d: { en: 'Choose healthcare volunteering with an official certificate (campaigns, awareness days, Hajj and Ramadan programs).', ar: 'اختر تطوعاً صحياً بشهادة رسمية، مثل الحملات والأيام التوعوية وبرامج الحج ورمضان.' } },
  { icon: 'steps', en: 'Clinical experience (3 points)', ar: 'خبرة سريرية (3 نقاط)',
    d: { en: 'Six months or more after internship in your first-preference specialty, supervised by a classified consultant or specialist. Get a dated letter.', ar: 'ستة أشهر أو أكثر بعد الامتياز في تخصص رغبتك الأولى، بإشراف استشاري أو أخصائي مصنّف، مع خطاب مؤرخ.' } },
  { icon: 'cap', en: 'Postgraduate degree (3 points)', ar: 'دراسات عليا (3 نقاط)',
    d: { en: 'A health-related diploma, master’s or PhD of at least one academic year, earned within 5 years.', ar: 'دبلوم أو ماجستير أو دكتوراه في مجال صحي، مدته سنة دراسية على الأقل، خلال آخر 5 سنوات.' } },
  { icon: 'chat', en: 'Beyond points: be competitive at interview', ar: 'ما بعد النقاط: تميّز في المقابلة',
    d: { en: 'Posters at SSCP or other conferences, leadership roles, teaching, a clear one-page CV, and 2–3 strong references.', ar: 'ملصقات علمية في مؤتمر الجمعية وغيره، وأدوار قيادية، وتدريس، وسيرة ذاتية واضحة من صفحة، وخطابا توصية أو ثلاثة.' } },
];

/* ---------- 9. International options ---------- */
PSN.international = [
  {
    flag: '🇺🇸', en: 'United States (ASHP residency)', ar: 'الولايات المتحدة (إقامة ASHP)',
    steps: [
      { en: 'Pass the TOEFL iBT in a test centre (the OET for Pharmacy is also accepted from 11 Jan 2027)', ar: 'اجتياز TOEFL iBT في مركز اختبار (ويُقبل OET للصيدلة ابتداءً من 11 يناير 2027)' },
      { en: 'Apply for FPGEC certification with NABP (education and licence review)', ar: 'التقديم على شهادة FPGEC لدى NABP (تقييم المؤهل والترخيص)' },
      { en: 'Pass the FPGEE (minimum score 75) → FPGEC certificate', ar: 'اجتياز FPGEE (الحد الأدنى 75) ← شهادة FPGEC' },
      { en: 'Complete state requirements: intern hours (varies, e.g. 1,500 h), NAPLEX and MPJE', ar: 'استيفاء متطلبات الولاية: ساعات التدريب (تختلف، مثل 1500 ساعة)، وNAPLEX وMPJE' },
      { en: 'Register for the ASHP Match: PGY1 first, then a PGY2 in pediatrics', ar: 'التسجيل في مطابقة ASHP: سنة PGY1 أولاً، ثم PGY2 في الأطفال' },
    ],
    note: { en: 'Many US programs do not sponsor visas. Saudi scholars have also trained through Ministry of Education agreements with US institutions.', ar: 'كثير من البرامج الأمريكية لا تكفل التأشيرات، وقد التحق مبتعثون سعوديون بهذه البرامج عبر اتفاقيات وزارة التعليم مع المؤسسات الأمريكية.' },
    links: [
      { en: 'NABP – Foreign pharmacy graduates', url: 'https://nabp.pharmacy/programs/foreign-pharmacy/' },
      { en: 'NABP – FPGEE', url: 'https://nabp.pharmacy/programs/fpgee/' },
      { en: 'ASHP Match – rules & eligibility', url: 'https://www.natmatch.com/ashprmp/rules.html' },
    ],
  },
  {
    flag: '🇨🇦', en: 'Canada (CPRB-accredited residency)', ar: 'كندا (إقامة معتمدة من CPRB)',
    steps: [
      { en: 'PEBC document evaluation', ar: 'تقييم الوثائق لدى PEBC' },
      { en: 'Eligible graduates skip the Evaluating Exam and go straight to Qualifying Exam Part I (since May 2025)', ar: 'يُعفى الخريجون المؤهلون من اختبار التقييم ويتقدمون مباشرة للجزء الأول من اختبار التأهيل (منذ مايو 2025)' },
      { en: 'Get a provincial licence; residents must be licensed for direct patient care', ar: 'الحصول على ترخيص المقاطعة، إذ يجب أن يكون المقيم مرخصاً لرعاية المرضى مباشرة' },
      { en: 'Apply through CSHP PRAMS (deadlines are often in the autumn); programs are 12 months', ar: 'التقديم عبر نظام PRAMS التابع لـ CSHP (غالباً ما تكون المواعيد النهائية في الخريف)، ومدة البرامج 12 شهراً' },
      { en: 'Hold CSHP membership during residency', ar: 'الاحتفاظ بعضوية CSHP خلال الإقامة' },
    ],
    links: [
      { en: 'PEBC – International graduates', url: 'https://pebc.ca/' },
      { en: 'CSHP – Residency program selection', url: 'https://cshp-scph.ca/program-selection' },
    ],
  },
  {
    flag: '🇸🇦', en: 'International standard, in Saudi Arabia', ar: 'معايير دولية داخل المملكة',
    steps: [
      { en: 'KFSH&RC Riyadh had the first ASHP-accredited PGY1 outside the US (2011)', ar: 'حصل مستشفى الملك فيصل التخصصي بالرياض على أول اعتماد ASHP لبرنامج PGY1 خارج الولايات المتحدة (2011)' },
      { en: 'KSU’s general clinical pharmacy residency is accredited by SCFHS and ASHP', ar: 'برنامج الإقامة العامة في جامعة الملك سعود معتمد من الهيئة ومن ASHP' },
    ],
    links: [
      { en: 'KFSH&RC – PGY1 Riyadh', url: 'https://www.kfshrc.edu.sa/en/education/postgraduate-medical-education/postgraduate-residencies/pharmacy-residency-program-pgy1---riyadh' },
      { en: 'KSU – Clinical Pharmacy Residency', url: 'https://pharmacy.ksu.edu.sa/en/node/2957' },
    ],
  },
];

/* ---------- 10. Guidelines & resources ---------- */
PSN.guideCats = [
  { id: 'resus', en: 'Code blue & resuscitation', ar: 'الإنعاش والكود الأزرق' },
  { id: 'sepsis', en: 'Sepsis', ar: 'الإنتان' },
  { id: 'id', en: 'Infections & antibiotics', ar: 'العدوى والمضادات الحيوية' },
  { id: 'resp', en: 'Asthma & respiratory', ar: 'الربو والجهاز التنفسي' },
  { id: 'neo', en: 'Neonatal', ar: 'حديثو الولادة' },
  { id: 'organ', en: 'Renal, endocrine, cardio, heme, neuro', ar: 'الكلى والغدد والقلب والدم والأعصاب' },
  { id: 'fluids', en: 'Fluids, nutrition & ICU', ar: 'السوائل والتغذية والعناية المركزة' },
  { id: 'safety', en: 'Medication safety', ar: 'سلامة الأدوية' },
  { id: 'refs', en: 'Drug references', ar: 'مراجع الأدوية' },
];
// tag: 'KSA' marks Saudi national documents. year shown as a badge.
PSN.guidelines = [
  { cat: 'resus', year: 2025, org: 'AHA / AAP', title: 'Pediatric Advanced Life Support (PALS) Guidelines', url: 'https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-advanced-life-support' },
  { cat: 'resus', year: 2025, org: 'AHA / AAP', title: 'Pediatric Basic Life Support Guidelines', url: 'https://pubmed.ncbi.nlm.nih.gov/41122891/' },
  { cat: 'resus', year: 2025, org: 'AAP', title: 'Neonatal Resuscitation Program (NRP) Guidelines', url: 'https://www.aap.org/en/pedialink/neonatal-resuscitation-program/neonatal-resuscitation-guidelines/' },
  { cat: 'resus', year: 2025, org: 'AHA', title: 'PALS course & materials', url: 'https://heart.org/pals' },

  { cat: 'sepsis', year: 2026, org: 'SCCM / ESICM', title: 'Surviving Sepsis Campaign: Sepsis and Septic Shock in Children 2026', url: 'https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-the-management-of-sepsis-and-septic-shock-in' },
  { cat: 'sepsis', year: 2024, org: 'SCCM / JAMA', title: 'Phoenix Criteria for Pediatric Sepsis and Septic Shock', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10900966/' },
  { cat: 'sepsis', year: 2020, org: 'SCCM / ESICM', title: 'Surviving Sepsis Campaign Pediatric Guidelines 2020 (previous edition)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7095013/' },
  { cat: 'sepsis', tag: 'KSA', org: 'Saudi MOH', title: 'Management of Pediatric Sepsis – National Policy', url: 'https://www.moh.gov.sa/Ministry/MediaCenter/Publications/Documents/management-pediatric-sepsis.pdf' },

  { cat: 'id', year: 2011, org: 'PIDS / IDSA', title: 'Community-Acquired Pneumonia in Infants and Children', url: 'https://academic.oup.com/cid/article/53/7/617/424575' },
  { cat: 'id', tag: 'KSA', org: 'SPIDS', title: 'Saudi Pediatric ID Society Statement on Pediatric CAP', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6372484/' },
  { cat: 'id', year: 2021, org: 'AAP', title: 'Well-Appearing Febrile Infants 8–60 Days Old', url: 'https://pubmed.ncbi.nlm.nih.gov/34281996/' },
  { cat: 'id', year: 2013, org: 'AAP', title: 'Diagnosis and Management of Acute Otitis Media', url: 'https://pubmed.ncbi.nlm.nih.gov/23439909/' },
  { cat: 'id', year: 2023, org: 'JCO', title: 'Fever and Neutropenia in Pediatric Cancer & HCT – 2023 Update', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10022858/' },
  { cat: 'id', tag: 'KSA', org: 'Saudi MOH', title: 'Lower Respiratory Tract Infections – Antimicrobial Management Protocol', url: 'https://www.moh.gov.sa/Ministry/MediaCenter/Publications/Documents/Lower-Respiratory-Tract-Infections-Management-Protocol.pdf' },

  { cat: 'resp', year: 2026, org: 'GINA', title: 'Global Strategy for Asthma Management and Prevention', url: 'https://ginasthma.org/2026-gina-strategy-report/' },
  { cat: 'resp', year: 2014, org: 'AAP', title: 'Diagnosis, Management and Prevention of Bronchiolitis', url: 'https://pubmed.ncbi.nlm.nih.gov/25349312/' },

  { cat: 'neo', year: 2022, org: 'AAP', title: 'Hyperbilirubinemia in the Newborn ≥ 35 Weeks', url: 'https://pubmed.ncbi.nlm.nih.gov/35927462/' },
  { cat: 'neo', tag: 'KSA', org: 'Saudi MOH', title: 'NICU Guidelines – Early-Onset Sepsis', url: 'https://www.moh.gov.sa/en/Ministry/MediaCenter/Publications/Documents/NICU_DIAGNOSIS_and_MANAGEMENT_GUIDELINES_of_EOS.pdf' },

  { cat: 'organ', year: 2023, org: 'IPNA', title: 'Steroid-Sensitive Nephrotic Syndrome in Children', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9589698/' },
  { cat: 'organ', year: 2022, org: 'ISPAD', title: 'Diabetic Ketoacidosis and Hyperglycemic Hyperosmolar State', url: 'https://doi.org/10.1111/pedi.13406' },
  { cat: 'organ', year: 2024, org: 'AHA (ACC summary)', title: 'Update on Diagnosis and Management of Kawasaki Disease', url: 'https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/11/15/18/52/update-on-diagnosis' },
  { cat: 'organ', year: 2024, org: 'ASH / ISTH', title: 'Treatment of Venous Thromboembolism in Pediatric Patients', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12235321/' },
  { cat: 'organ', year: 2016, org: 'AES', title: 'Treatment of Convulsive Status Epilepticus in Children and Adults', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4749120/' },

  { cat: 'fluids', year: 2018, org: 'AAP', title: 'Maintenance Intravenous Fluids in Children', url: 'https://doi.org/10.1542/peds.2018-3083' },
  { cat: 'fluids', year: 2018, org: 'ESPGHAN / ESPEN', title: 'Pediatric Parenteral Nutrition Guidelines', url: 'https://doi.org/10.1016/j.clnu.2018.06.946' },
  { cat: 'fluids', tag: 'KSA', org: 'Saudi MOH', title: 'Pediatric Intensive Care Handbook – Pharmacology & Practical Guidelines', url: 'https://www.moh.gov.sa/Documents/Intensive-Care-for-Children.pdf' },

  { cat: 'safety', year: 2025, org: 'PPA', title: 'KIDs List: Key Potentially Inappropriate Drugs in Pediatrics', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12351480/' },
  { cat: 'safety', org: 'ASHP', title: 'Pediatric Medication Safety Resources', url: 'https://www.ashp.org/pharmacy-practice/resource-centers/clinical-pharmacy-resources/pediatrics/articles-and-guidelines/medication-safety' },
  { cat: 'safety', year: 2018, org: 'ASHP / PPAG', title: 'Guidelines for Providing Pediatric Pharmacy Services', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6027974/' },

  { cat: 'refs', tag: 'KSA', org: 'SFDA', title: 'Saudi Drug Information System', url: 'https://sdi.sfda.gov.sa/' },
  { cat: 'refs', org: 'RPS', title: 'BNF for Children (subscription)', url: 'https://membership.rcpharm.org/publications/bnfc' },
  { cat: 'refs', org: 'RCH Melbourne', title: 'Royal Children’s Hospital Medicines Information', url: 'https://www.rch.org.au/pharmacy/medicines-information/' },
  { cat: 'refs', org: 'ASHP', title: 'Pediatric Pharmacy Practice Resources', url: 'https://www.ashp.org/pharmacy-practice/resource-centers/clinical-pharmacy-resources/pediatrics/practice-resources' },
  { cat: 'refs', org: 'PPA', title: 'Pediatric Pharmacy Association', url: 'https://ppag.org/' },
  { cat: 'refs', org: 'NLM', title: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/' },
];

/* ---------- 11. Dosing & medication safety concepts ---------- */
PSN.safety = [
  { en: 'Use the current weight in kg', ar: 'استخدم الوزن الحالي بالكيلوغرام', d: { en: 'Most pediatric doses are weight-based. Use a recent measured weight and recheck it when a dose looks unusual.', ar: 'معظم جرعات الأطفال تعتمد على الوزن، فاستخدم وزناً حديثاً مقاساً وأعد التحقق منه عند أي جرعة غير مألوفة.' } },
  { en: 'mg/kg/dose ≠ mg/kg/day', ar: 'ملغم/كغم/جرعة ≠ ملغم/كغم/يوم', d: { en: 'Confusing a daily total with a single dose can multiply the intended dose.', ar: 'الخلط بين الجرعة اليومية والجرعة الواحدة قد يضاعف الجرعة المقصودة.' } },
  { en: 'Check interval & maximum dose', ar: 'تحقّق من الفاصل الزمني والحد الأقصى', d: { en: 'In heavier children, weight-based doses can exceed the usual maximum.', ar: 'قد تتجاوز الجرعات المحسوبة بالوزن الحدَّ الأقصى المعتاد لدى الأطفال الأثقل وزناً.' } },
  { en: 'Confirm liquid concentration', ar: 'تأكّد من تركيز الدواء السائل', d: { en: 'The same drug may come in several strengths. Confirm before converting mg to mL.', ar: 'قد يتوفر الدواء بعدة تراكيز، فتأكد قبل التحويل من الملغم إلى الملّيلتر.' } },
  { en: 'Never mix up mg and mL', ar: 'لا تخلط بين الملغم والملّيلتر', d: { en: 'Write the dose in mg and state the matching volume separately.', ar: 'اكتب الجرعة بالملغم واذكر الحجم المقابل لها بشكل منفصل.' } },
  { en: 'Age-appropriate drugs & excipients', ar: 'أدوية وسواغات مناسبة للعمر', d: { en: 'Check the KIDs List for drugs and excipients to avoid in certain ages.', ar: 'راجع قائمة KIDs لمعرفة الأدوية والسواغات التي يُتجنب استخدامها في أعمار معينة.' } },
  { en: 'Neonates: gestational & postnatal age', ar: 'حديثو الولادة: عمر الحمل والعمر بعد الولادة', d: { en: 'Neonatal dosing often depends on both ages, not weight alone.', ar: 'تعتمد جرعات حديثي الولادة غالباً على العمرين معاً لا على الوزن وحده.' } },
  { en: 'Renal & hepatic function', ar: 'وظائف الكلى والكبد', d: { en: 'Organ function matures with age and changes with illness.', ar: 'تنضج وظائف الأعضاء مع العمر وتتغير أثناء المرض.' } },
  { en: 'Infusions: concentration, rate, compatibility', ar: 'المحاليل: التركيز والمعدل والتوافق', d: { en: 'Especially important when fluid volume is limited.', ar: 'ذلك مهم خاصة عند محدودية كمية السوائل.' } },
  { en: 'Right measuring device', ar: 'أداة القياس المناسبة', d: { en: 'Use oral syringes, not household spoons.', ar: 'استخدم المحاقن الفموية لا الملاعق المنزلية.' } },
  { en: 'Teach caregivers clearly', ar: 'علّم مقدمي الرعاية بوضوح', d: { en: 'Use plain language, show how to measure, and ask them to explain it back.', ar: 'استخدم لغة بسيطة، ووضّح طريقة القياس عملياً، واطلب منهم إعادة الشرح.' } },
  { en: 'High-alert medications', ar: 'الأدوية عالية الخطورة', d: { en: 'Follow institutional double-check policies.', ar: 'اتبع سياسات التحقق المزدوج في منشأتك.' } },
];

/* ---------- 12. Research & professional development ---------- */
PSN.research = [
  { icon: 'flask', en: 'Start a case report', ar: 'ابدأ بتقرير حالة', d: { en: 'An interesting pediatric case from rotations, written up with your preceptor.', ar: 'حالة مميزة من التدريب تكتبها مع مدربك.' } },
  { icon: 'search', en: 'Join a retrospective study', ar: 'انضم إلى دراسة استعادية', d: { en: 'Ask pediatric clinical pharmacists and faculty about ongoing projects at your hospital or college.', ar: 'اسأل الصيادلة الإكلينيكيين وأعضاء هيئة التدريس عن المشاريع القائمة في مستشفاك أو كليتك.' } },
  { icon: 'star', en: 'Present a poster', ar: 'قدّم ملصقاً علمياً', d: { en: 'Submit abstracts to the SSCP annual conference and other national meetings.', ar: 'أرسل ملخصاتك إلى مؤتمر الجمعية السنوي وغيره من الملتقيات الوطنية.' } },
  { icon: 'shield', en: 'Quality & safety projects', ar: 'مشاريع الجودة والسلامة', d: { en: 'Medication-error audits and QI projects also count as scholarly work.', ar: 'تدقيق الأخطاء الدوائية ومشاريع تحسين الجودة تُعد عملاً علمياً أيضاً.' } },
  { icon: 'book', en: 'Read one paper a week', ar: 'اقرأ ورقة علمية أسبوعياً', d: { en: 'Follow pediatric pharmacy journals and the guidelines in this toolkit.', ar: 'تابع مجلات صيدلة الأطفال والإرشادات المذكورة في هذا الدليل.' } },
  { icon: 'video', en: 'Attend PSN webinars', ar: 'احضر ندوات الشبكة', d: { en: 'Monthly resident-led webinars: learn and network.', ar: 'ندوات شهرية يقدّمها المقيمون، تتعلم فيها وتبني علاقاتك المهنية.' } },
];

/* ---------- 13. Webinars & membership ---------- */
// Set PSN.upcoming = null when there is no announced webinar.
PSN.upcoming = null;
/* Example:
PSN.upcoming = { title: 'Webinar title', date: '2027-02-18', time: '8:00 PM (KSA)',
  speaker: 'Speaker name', registerUrl: 'https://…' };
*/
PSN.previousWebinars = [
  'Kawasaki Management in Children',
  'Optimizing Nephrotic Syndrome Management in Pediatrics',
  'Direct Oral Anticoagulants in Pediatrics: Bridging Evidence and Clinical Practice',
];
PSN.links = [
  { icon: 'x', en: 'Pediatric PSN on X', ar: 'الشبكة على منصة X', sub: '@SSCPpedspsn', url: 'https://x.com/SSCPpedspsn' },
  { icon: 'x', en: 'SSCP on X', ar: 'الجمعية على منصة X', sub: '@SSCP_KSA', url: 'https://x.com/SSCP_KSA' },
  { icon: 'globe', en: 'SSCP website & membership', ar: 'موقع الجمعية والعضوية', sub: 'sscp.org.sa', url: 'https://sscp.org.sa/' },
  { icon: 'chat', en: 'Contact SSCP', ar: 'تواصل مع الجمعية', sub: 'sscp.org.sa/contact-us', url: 'https://sscp.org.sa/contact-us/' },
];

/* ---------- 14. Sign-up form options ---------- */
PSN.levels = [
  { en: 'Pharmacy student', ar: 'طالب/ة صيدلة' }, { en: 'Intern', ar: 'متدرب/ة امتياز' },
  { en: 'Pharmacist', ar: 'صيدلي/ة' }, { en: 'Resident', ar: 'مقيم/ة' },
  { en: 'Clinical pharmacist', ar: 'صيدلي/ة إكلينيكي/ة' }, { en: 'Faculty', ar: 'عضو هيئة تدريس' }, { en: 'Other', ar: 'أخرى' },
];
PSN.interests = [
  { en: 'General pediatrics', ar: 'طب الأطفال العام' }, { en: 'PICU', ar: 'العناية المركزة للأطفال' },
  { en: 'NICU', ar: 'العناية المركزة لحديثي الولادة' }, { en: 'Hematology / Oncology', ar: 'أمراض الدم والأورام' },
  { en: 'Infectious diseases', ar: 'الأمراض المعدية' }, { en: 'Cardiology', ar: 'أمراض القلب' },
  { en: 'Nephrology / Transplant', ar: 'الكلى والزراعة' }, { en: 'Nutrition', ar: 'التغذية' },
  { en: 'Research', ar: 'البحث العلمي' }, { en: 'Residency preparation', ar: 'الاستعداد للإقامة' },
];
PSN.wants = [
  { en: 'Webinars', ar: 'الندوات' }, { en: 'Residency guidance', ar: 'إرشاد للإقامة' },
  { en: 'Research opportunities', ar: 'فرص بحثية' }, { en: 'Volunteering', ar: 'التطوع' },
  { en: 'Workshops', ar: 'ورش العمل' }, { en: 'Case discussions', ar: 'مناقشة الحالات' },
];

/* =====================================================================
   v3 — Overview & pathway content
   ===================================================================== */
PSN.roles = [
  { en: 'Review and optimise pharmacotherapy', ar: 'مراجعة العلاج الدوائي وتحسينه' },
  { en: 'Verify weight-based doses', ar: 'التحقق من الجرعات المحسوبة حسب الوزن' },
  { en: 'Identify and prevent medication errors', ar: 'اكتشاف الأخطاء الدوائية والوقاية منها' },
  { en: 'Join multidisciplinary clinical rounds', ar: 'المشاركة في الجولات السريرية متعددة التخصصات' },
  { en: 'Therapeutic drug monitoring', ar: 'المراقبة العلاجية لمستويات الأدوية' },
  { en: 'Assess drug interactions and adverse reactions', ar: 'تقييم التداخلات الدوائية والتفاعلات الضارة' },
  { en: 'Adjust therapy for renal and hepatic function', ar: 'تعديل العلاج وفق وظائف الكلى والكبد' },
  { en: 'Support antimicrobial stewardship', ar: 'دعم برامج الإشراف على مضادات الميكروبات' },
  { en: 'Recommend suitable formulations and administration', ar: 'التوصية بالأشكال الصيدلانية وطرق الإعطاء المناسبة' },
  { en: 'Counsel patients and caregivers', ar: 'تثقيف المرضى ومقدمي الرعاية' },
  { en: 'Support safe transitions of care', ar: 'دعم الانتقال الآمن بين مستويات الرعاية' },
  { en: 'Research, teaching and quality improvement', ar: 'البحث العلمي والتعليم وتحسين الجودة' },
];
PSN.areas = [
  { en: 'General Pediatrics', ar: 'طب الأطفال العام', d: { en: 'Common acute and chronic conditions on general wards.', ar: 'الحالات الحادة والمزمنة الشائعة في أقسام التنويم العامة.' } },
  { en: 'Pediatric Intensive Care (PICU)', ar: 'العناية المركزة للأطفال', d: { en: 'Sedation, analgesia, infusions and organ support.', ar: 'التهدئة وتسكين الألم والمحاليل الوريدية ودعم الأعضاء.' } },
  { en: 'Neonatal Intensive Care (NICU)', ar: 'العناية المركزة لحديثي الولادة', d: { en: 'Preterm and critically ill newborns; age-based dosing.', ar: 'الخُدّج وحديثو الولادة ذوو الحالات الحرجة، والجرعات حسب العمر.' } },
  { en: 'Hematology & Oncology', ar: 'أمراض الدم والأورام', d: { en: 'Chemotherapy verification and supportive care.', ar: 'التحقق من العلاج الكيميائي والرعاية الداعمة.' } },
  { en: 'Cardiology', ar: 'أمراض القلب', d: { en: 'Congenital and acquired heart disease, anticoagulation.', ar: 'أمراض القلب الخلقية والمكتسبة ومضادات التخثر.' } },
  { en: 'Infectious Diseases', ar: 'الأمراض المعدية', d: { en: 'Antimicrobial selection, dosing and stewardship.', ar: 'اختيار مضادات الميكروبات وجرعاتها والإشراف عليها.' } },
  { en: 'Emergency Medicine', ar: 'طب الطوارئ', d: { en: 'Resuscitation and urgent medication support.', ar: 'الإنعاش والدعم الدوائي في الحالات الطارئة.' } },
  { en: 'Nutrition Support', ar: 'الدعم الغذائي', d: { en: 'Parenteral and enteral nutrition for growth.', ar: 'التغذية الوريدية والمعوية لدعم النمو.' } },
  { en: 'Transplantation', ar: 'زراعة الأعضاء', d: { en: 'Immunosuppression before and after transplant.', ar: 'العلاج المثبط للمناعة قبل الزراعة وبعدها.' } },
  { en: 'Ambulatory Care', ar: 'الرعاية الخارجية', d: { en: 'Clinic care for chronic conditions and families.', ar: 'رعاية الأمراض المزمنة والأسر في العيادات.' } },
];
PSN.differences = [
  { en: 'Developmental pharmacokinetics and pharmacodynamics', ar: 'تغيّر الحرائك الدوائية والديناميكا الدوائية مع النمو' },
  { en: 'Age-related physiological differences', ar: 'الفروق الفسيولوجية المرتبطة بالعمر' },
  { en: 'Weight- or body-surface-area-based dosing', ar: 'الجرعات حسب الوزن أو مساحة سطح الجسم' },
  { en: 'Limited pediatric evidence for some medicines', ar: 'محدودية الأدلة الخاصة بالأطفال لبعض الأدوية' },
  { en: 'Formulation and concentration challenges', ar: 'تحديات الأشكال الصيدلانية والتراكيز' },
  { en: 'Higher risk of calculation and administration errors', ar: 'خطر أعلى لأخطاء الحساب والإعطاء' },
  { en: 'Reliance on caregivers to give medicines', ar: 'الاعتماد على مقدمي الرعاية في إعطاء الأدوية' },
];

PSN.pathway = [
  { id: 'pharmd', icon: 'cap', en: 'PharmD Degree', ar: 'درجة دكتور صيدلة', when: { en: 'University', ar: 'الجامعة' },
    intro: { en: 'Complete a recognised pharmacy degree (PharmD or BPharm). Your GPA counts for 30% of the SCFHS matching score.', ar: 'أكمل درجة صيدلة معترفاً بها (دكتور صيدلة أو بكالوريوس). يمثل معدلك 30% من نقاط مفاضلة الهيئة.' },
    list: [
      { en: 'Build a strong pharmacotherapy foundation', ar: 'ابنِ أساساً متيناً في العلاج الدوائي' },
      { en: 'Practise pharmaceutical calculations', ar: 'تدرّب على الحسابات الصيدلانية' },
      { en: 'Join pediatric learning activities and PSN webinars', ar: 'شارك في أنشطة صيدلة الأطفال وندوات الشبكة' },
      { en: 'Start research early with a faculty mentor', ar: 'ابدأ البحث مبكراً مع مرشد من هيئة التدريس' },
    ] },
  { id: 'experience', icon: 'briefcase', en: 'Clinical Experience', ar: 'الخبرة السريرية', when: { en: 'Internship year', ar: 'سنة الامتياز' },
    intro: { en: 'Your internship year is your chance to see pediatric practice. You need the completion certificate to apply.', ar: 'سنة الامتياز فرصتك لمعايشة ممارسة صيدلة الأطفال، وتحتاج شهادة إتمامها للتقديم.' },
    list: [
      { en: 'Choose general pediatrics, PICU or NICU rotations', ar: 'اختر دورات طب الأطفال العام أو العناية المركزة للأطفال أو حديثي الولادة' },
      { en: 'Present a pediatric case to your preceptor', ar: 'اعرض حالة أطفال على مدربك' },
      { en: 'Ask for a reference letter while it is fresh', ar: 'اطلب خطاب توصية في وقته' },
      { en: 'Pass the SPLE — it is 55% of your matching score', ar: 'اجتز اختبار SPLE، فهو يمثل 55% من نقاط المفاضلة' },
    ] },
  { id: 'residency', icon: 'award', en: 'Residency Training', ar: 'التدريب في الإقامة', when: { en: '≈ 2 years', ar: 'نحو سنتين' },
    intro: { en: 'The Clinical Pharmacy Diploma (or an ASHP-accredited PGY1) gives you general clinical training.', ar: 'يمنحك دبلوم الصيدلة السريرية (أو برنامج PGY1 معتمد من ASHP) تدريباً سريرياً عاماً.' },
    list: [
      { en: 'Rotations: internal medicine, ID, critical care, cardiology', ar: 'الدورات: الباطنة والأمراض المعدية والعناية المركزة والقلب' },
      { en: 'Plus drug information, practice management and research', ar: 'إضافة إلى معلومات الأدوية وإدارة الممارسة والبحث' },
      { en: 'Use electives to gain pediatric experience', ar: 'استفد من الدورات الاختيارية لاكتساب خبرة في الأطفال' },
      { en: 'Pass the final written and clinical exams', ar: 'اجتز الاختبارات النهائية التحريرية والسريرية' },
    ] },
  { id: 'specialization', icon: 'target', en: 'Specialization & Career Advancement', ar: 'التخصص والتقدم المهني', when: { en: '≈ 1 year + career', ar: 'نحو سنة ثم المسيرة المهنية' },
    intro: { en: 'Apply to the SCFHS Clinical Pharmacy main specialty (pediatrics) or a PGY2 in pediatrics, then grow your career.', ar: 'قدّم على الاختصاص الرئيس للصيدلة السريرية (الأطفال) لدى الهيئة أو برنامج PGY2 في الأطفال، ثم طوّر مسيرتك.' },
    list: [
      { en: 'About 1 year of pediatric training, then SCFHS final exams', ar: 'نحو سنة من التدريب في الأطفال، ثم اختبارات الهيئة النهائية' },
      { en: 'Practise according to your SCFHS classification', ar: 'مارس المهنة وفق تصنيفك لدى الهيئة' },
      { en: 'Board certification (e.g. BCPPS), teaching and leadership', ar: 'شهادات البورد (مثل BCPPS)، والتدريس، والقيادة' },
      { en: 'Research, quality improvement and PSN activities', ar: 'البحث وتحسين الجودة والمشاركة في أنشطة الشبكة' },
    ] },
];
