import type { PortfolioData } from '../types/portfolio';

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: {
      ar: 'السعيد سليمان',
      en: 'Elsaeed Soliman',
    },
    role: {
      ar: 'مهندس ضمان ومراقبة الجودة | مختبر برمجيات',
      en: 'QA/QC Engineer | Software Tester',
    },
    tagline: {
      ar: 'أحوّل التفاصيل الدقيقة إلى منتجات برمجية مستقرة وخالية من الأخطاء.',
      en: 'Turning edge cases into reliable, rock-solid software experiences.',
    },
    summary: {
      ar: 'مهندس ضمان جودة برمجيات شغوف بتقديم منتجات برمجية موثوقة وعالية الجودة. أمتلك خبرة عملية في الاختبار اليدوي، واختبار واجهات البرمجة (API) عبر Postman، والتحقق من قواعد البيانات باستخدام SQL، وتتبع الأخطاء عبر Jira ضمن منهجيات Agile. متمكن من اكتشاف العيوب مبكراً وتصميم حالات اختبار فعّالة والتعاون مع فرق التطوير لرفع جودة المنتج، وأعمل حالياً على توسيع خبرتي في أتمتة الاختبارات.',
      en: 'Software Quality Assurance Engineer passionate about delivering reliable, high-quality software products. Hands-on experience in Manual Testing, API Testing (Postman), SQL Database Validation, Jira, and Agile methodologies. Skilled at identifying defects early, designing effective test cases, and collaborating with development teams to elevate software quality. Currently expanding expertise in Test Automation.',
    },
    location: {
      ar: 'القاهرة، مصر',
      en: 'Cairo, Egypt',
    },
    email: 'ssoliman794@gmail.com',
    phone: '+201019894027',
    linkedin: 'https://linkedin.com/in/saeedsoliman',
    avatarUrl: '/images/elsaeed.jpg',
    cvUrl: '/Elsaeed_Soliman_CV.pdf',
    availableForWork: true,
    availabilityLabel: {
      ar: 'متاح لفرص ضمان الجودة والعمل عن بُعد',
      en: 'Open to QA/QC Roles & Remote Projects',
    },
    stats: {
      yearsExp: '2+',
      projectsTested: '14',
      testCases: '1,200+',
      bugResolutionRate: '99.4%',
    },
  },

  experiences: [
    {
      id: 'exp-tharad',
      role: {
        ar: 'مختبر برمجيات (Software Tester)',
        en: 'Software Tester',
      },
      company: {
        ar: 'Tharad Tech',
        en: 'Tharad Tech',
      },
      period: {
        ar: 'يوليو 2026 – الآن',
        en: 'Jul 2026 – Present',
      },
      location: {
        ar: 'القاهرة، مصر',
        en: 'Cairo, Egypt',
      },
      type: {
        ar: 'دوام كامل',
        en: 'Full-time',
      },
      bullets: {
        ar: [
          'تنفيذ الاختبارات الوظيفية واختبارات التراجع (Regression) واختبارات النظام لضمان جودة واستقرار البرمجيات.',
          'تصميم وتنفيذ حالات الاختبار بناءً على المتطلبات التجارية والتقنية للمشاريع.',
          'تحديد وتوثيق وتتبع الأخطاء البرمجية بدقة باستخدام أدوات تتبع العيوب.',
          'إجراء اختبارات واجهة المستخدم وسهولة الاستخدام عبر مختلف الأجهزة والبيئات.',
        ],
        en: [
          'Execute functional, regression, and system testing to ensure software quality and reliability.',
          'Design and execute test cases based on business and technical requirements.',
          'Identify, document, and track bugs using bug-tracking tools.',
          'Perform UI and usability testing across different devices and environments.',
        ],
      },
    },
    {
      id: 'exp-munajatuk',
      role: {
        ar: 'مهندس ضمان ومراقبة الجودة (QA/QC)',
        en: 'QA/QC Engineer',
      },
      company: {
        ar: 'تطبيق مناجاتك (Munajatuk App)',
        en: 'Munajatuk App (مُناجاتك)',
      },
      period: {
        ar: 'يوليو 2026 – الآن',
        en: 'Jul 2026 – Present',
      },
      location: {
        ar: 'تطبيق موبايل (iOS / Android)',
        en: 'Mobile App (iOS / Android)',
      },
      type: {
        ar: 'ضمان جودة',
        en: 'QA/QC',
      },
      bullets: {
        ar: [
          'إجراء اختبارات التراجع (Regression) للتأكد من أن الإصلاحات والتحديثات لا تؤثر على الوظائف القائمة.',
          'تنفيذ اختبارات التوافق عبر الأجهزة وسهولة الاستخدام لضمان تجربة سلسة ومستقرة.',
          'التعاون المباشر مع فريق التطوير لإعادة إنتاج الأخطاء وتحليلها والتحقق من حلها.',
          'المساهمة الفعّالة في تحسين الجودة العامة والاستقرار وتجربة المستخدم للتطبيق.',
        ],
        en: [
          'Conducted regression testing to ensure fixes did not affect existing functionality.',
          'Performed cross-device and usability testing to ensure a consistent and reliable user experience.',
          'Collaborated with the development team to reproduce, analyze, and resolve reported issues.',
          'Contributed to improving the overall quality, stability, and user experience of the application.',
        ],
      },
    },
    {
      id: 'exp-hafah-qa',
      role: {
        ar: 'مهندس اختبار برمجيات (دوام جزئي)',
        en: 'Software Testing Engineer (Part-time)',
      },
      company: {
        ar: 'حافة (Hafah)',
        en: 'Hafah',
      },
      period: {
        ar: 'ديسمبر 2024 – الآن',
        en: 'Dec 2024 – Present',
      },
      location: {
        ar: 'المملكة العربية السعودية (عن بُعد)',
        en: 'Saudi Arabia (Remote)',
      },
      type: {
        ar: 'عن بُعد',
        en: 'Remote',
      },
      bullets: {
        ar: [
          'اختبار تطبيقات الويب والموبايل عن بُعد بما يشمل الاختبارات الوظيفية والتراجع والدخان (Smoke) قبل كل إصدار.',
          'إجراء اختبارات API باستخدام Postman للتحقق من نقاط النهاية والاستجابات وأكواد الحالة ومعالجة الأخطاء.',
          'التحقق من سلامة البيانات عبر كتابة وتشغيل استعلامات SQL مباشرة على قاعدة بيانات التطبيق.',
          'الإبلاغ عن العيوب وتتبعها في Jira بخطوات إعادة إنتاج واضحة والتحقق من الإصلاحات مع الفريق.',
        ],
        en: [
          'Test web and mobile applications remotely, covering functional, regression, and smoke testing before each release.',
          'Perform API testing with Postman to validate endpoints, responses, status codes, and error handling.',
          'Validate data integrity by running SQL queries against the application database.',
          'Report and track defects in Jira with clear reproduction steps, and verify fixes with the development team.',
        ],
      },
    },
    {
      id: 'exp-hafah-qc',
      role: {
        ar: 'مراقب جودة (Quality Control)',
        en: 'Quality Control',
      },
      company: {
        ar: 'حافة (Hafah)',
        en: 'Hafah',
      },
      period: {
        ar: 'ديسمبر 2024 – يوليو 2025',
        en: 'Dec 2024 – Jul 2025',
      },
      location: {
        ar: 'المملكة العربية السعودية (عن بُعد)',
        en: 'Saudi Arabia (Remote)',
      },
      type: {
        ar: 'عن بُعد',
        en: 'Remote',
      },
      bullets: {
        ar: [
          'مراجعة الميزات الجديدة مقابل متطلبات العمل للتأكد من مطابقتها للتوقعات قبل الإطلاق.',
          'تنفيذ حالات الاختبار اليدوي وتوثيق نتائج الاختبار لكل إصدار (Build).',
          'رفع تقارير مشاكل الواجهة والوظائف بخطوات واضحة ولقطات شاشة ومقارنة النتائج المتوقعة بالفعلية.',
        ],
        en: [
          'Reviewed new features against business requirements to make sure they worked as expected before release.',
          'Executed manual test cases and documented test results for each build.',
          'Reported UI and functional issues with clear steps, screenshots, and expected vs. actual results.',
        ],
      },
    },
  ],

  projects: [
    {
      id: 'proj-rahma',
      title: {
        ar: 'رحمة — منصة الرعاية والاستشارات الطبية',
        en: 'Rahma — Healthcare & Medical Consultations',
      },
      subtitle: {
        ar: 'جلسات واستشارات طبية عبر الإنترنت',
        en: 'Online Medical Sessions & Consultations',
      },
      category: 'healthcare',
      period: '2026',
      url: 'https://rahmamed.com/',
      imageUrl: '/images/projects/rahma.png',
      description: {
        ar: 'منصة رعاية صحية رقمية متكاملة للاستشارات الطبية عن بُعد، مع تجربة مستخدم ميسّرة لحجز المواعيد وإدارة الجلسات.',
        en: 'A digital healthcare platform for remote medical consultations with accessible appointment booking and session flows.',
      },
      highlights: {
        ar: [
          'اختبار شاشات المرضى والأطباء ومسارات حجز الجلسات عبر أجهزة متعددة.',
          'إجراء اختبارات التراجع (Regression) والـ UI/UX قبل كل إطلاق.',
        ],
        en: [
          'Tested patient and doctor flows, appointment booking, and accessibility across devices.',
          'Executed regression and UI/UX verification suites prior to every release.',
        ],
      },
      tools: ['Usability QA', 'Cross-Device', 'Regression', 'Jira'],
      metrics: { ar: 'استقرار عالٍ لتجربة المرضى', en: 'High Accessibility & Stability' },
      featured: true,
    },
    {
      id: 'proj-futurex',
      title: {
        ar: 'Future X — منصة الذكاء الاصطناعي',
        en: 'Future X — AI Platform',
      },
      subtitle: {
        ar: 'حلول ذكية ولوحات تحكم للتحول الرقمي',
        en: 'AI-Driven Dashboards & Smart Solutions',
      },
      category: 'ai',
      period: '2026',
      url: 'https://futurex-ai.com/ar',
      imageUrl: '/images/projects/futurex.png',
      description: {
        ar: 'منصة مدعومة بالذكاء الاصطناعي تركز على الابتكار والحلول الذكية والتحول الرقمي.',
        en: 'An AI-driven platform focused on smart digital transformation solutions.',
      },
      highlights: {
        ar: [
          'اختبار الميزات المدعومة بالذكاء الاصطناعي ومقارنة المخرجات بالنتائج المتوقعة.',
          'التحقق من تناسق الواجهة والاستجابة السليمة عبر جميع أحجام الشاشات.',
        ],
        en: [
          'Tested AI-driven features and dashboards against expected outputs.',
          'Verified UI consistency and responsive layouts across viewports.',
        ],
      },
      tools: ['Functional QA', 'AI Output Testing', 'Responsive QA'],
      metrics: { ar: 'دقة مخرجات وتناسق كامل', en: 'Verified AI Outputs & UI' },
      featured: true,
    },
    {
      id: 'proj-shagheel',
      title: {
        ar: 'شغيل — تطبيق خدمات صيانة منزلية',
        en: 'Shagheel — Home Services App',
      },
      subtitle: {
        ar: 'سوق ذكي لخدمات الصيانة والنظافة المنزلية',
        en: 'Smart Home Maintenance & Cleaning Marketplace',
      },
      category: 'mobile',
      period: '2026',
      url: 'https://shagheel.app/',
      imageUrl: '/images/projects/shagheel.png',
      description: {
        ar: 'تطبيق وسوق ذكي للخدمات المنزلية يربط المستخدمين بمقدمي الصيانة والنظافة الموثوقين.',
        en: 'A smart home services marketplace connecting users with trusted maintenance and cleaning providers.',
      },
      highlights: {
        ar: [
          'اختبار رحلة الحجز كاملة (End-to-End) من اختيار الخدمة والجدولة حتى إدارة الطلب.',
          'فحص واجهات البرمجة (APIs) عبر Postman والتحقق من حالات الطلب.',
        ],
        en: [
          'Tested full E2E booking flows from service selection to order completion.',
          'Validated backend APIs with Postman and tracked defects in Jira.',
        ],
      },
      tools: ['Postman API', 'E2E Testing', 'SQL', 'Jira'],
      metrics: { ar: 'اختبار كامل لمسار الحجز والـ API', en: 'Full E2E Booking & API QA' },
      featured: true,
    },
    {
      id: 'proj-munajatuk',
      title: {
        ar: 'مُناجاتك — القرآن الكريم والأذكار',
        en: 'Munajatuk — Islamic Spiritual App',
      },
      subtitle: {
        ar: 'القرآن الكريم والأذكار والأذان ومواقيت الصلاة',
        en: 'Holy Quran, Azkar, Adhan & Prayer Times',
      },
      category: 'mobile',
      period: 'Dec 2025 – Present',
      url: 'https://monaajatak.app/',
      imageUrl: '/images/projects/monaajatak.webp',
      description: {
        ar: 'تطبيق روحاني متكامل يجمع القرآن الكريم، الأذكار اليومية، التسبيح، والأذان ومواقيت الصلاة.',
        en: 'An Islamic app combining the Holy Quran, daily Azkar, Tasbeeh, Adhan, and prayer times.',
      },
      highlights: {
        ar: [
          'اختبار قراءة القرآن والأذكار ومواقيت الصلاة عبر أجهزة Android و iOS.',
          'تنفيذ اختبارات التراجع (Regression) مع كل إصدار لضمان ثبات التطبيق.',
        ],
        en: [
          'Tested Quran reading, Azkar, and prayer time accuracy on Android & iOS.',
          'Ran full regression suites on every release build.',
        ],
      },
      tools: ['Mobile QA', 'iOS & Android', 'Regression', 'Cross-Device'],
      metrics: { ar: 'توافق كامل على iOS و Android', en: 'Zero Regressions on Release' },
      featured: true,
    },
    {
      id: 'proj-tharaa',
      title: {
        ar: 'ثراء — منصة المعادن الثمينة',
        en: 'Tharaa — Precious Metals Platform',
      },
      subtitle: {
        ar: 'امتلاك الذهب والفضة الفعلي بالجرام',
        en: 'Physical Gold & Silver Owned by the Gram',
      },
      category: 'web',
      period: '2026',
      url: 'https://tharaapreciousmetals.com/',
      imageUrl: '/images/projects/tharaa.png',
      description: {
        ar: 'منصة مالية رقمية لشراء وامتلاك الذهب والفضة الفعلي بالجرام مع تتبع الأسعار والمحافظ.',
        en: 'A fintech platform for owning physical gold and silver by the gram with live pricing.',
      },
      highlights: {
        ar: [
          'التحقق من دقة الحسابات المالية والأوزان بالجرام وسلامة بيانات المعاملات في SQL.',
          'اختبار واجهات API وتدفق تسجيل المستخدمين والتحقق.',
        ],
        en: [
          'Validated pricing calculations, gram precision, and SQL transaction integrity.',
          'Tested API reliability and end-to-end onboarding flows.',
        ],
      },
      tools: ['Fintech QA', 'API Testing', 'SQL Validation', 'E2E'],
      metrics: { ar: 'دقة 100% في حسابات المعاملات', en: '100% Transaction Precision' },
      featured: true,
    },
    {
      id: 'proj-hagat',
      title: {
        ar: 'حاجات — أول سوبر آب مصري متكامل',
        en: 'Hagat — Egyptian Super App',
      },
      subtitle: {
        ar: 'سوبر آب يجمع كل الاحتياجات اليومية',
        en: 'All-in-One Everyday Services Super App',
      },
      category: 'mobile',
      period: '2026',
      url: 'https://hagatapp.com/',
      imageUrl: '/images/projects/hagat.png',
      description: {
        ar: 'أول سوبر آب مصري متكامل يجمع المتاجر والخدمات اليومية المتنوعة في تجربة واحدة.',
        en: 'An integrated Egyptian super app bringing multiple daily stores and services into one app.',
      },
      highlights: {
        ar: [
          'اختبار الأقسام المتعددة وسلة التسوق ومسارات الدفع والطلبات.',
          'تتبع الأخطاء والتحقق من إصلاحها عبر Android و iOS.',
        ],
        en: [
          'Tested multi-category storefronts, cart, checkout, and order tracking.',
          'Verified defect fixes across Android and iOS builds.',
        ],
      },
      tools: ['Super App QA', 'Functional Testing', 'API', 'Jira'],
      metrics: { ar: 'تغطية شاملة لمسارات الطلب', en: 'End-to-End Commerce QA' },
      featured: true,
    },
    {
      id: 'proj-madariq',
      title: {
        ar: 'مدارك — منصة تعليمية متكاملة',
        en: 'Madarek — Educational Platform',
      },
      subtitle: {
        ar: 'محتوى تعليمي وتدريبي تفاعلي',
        en: 'Interactive Learning & Training Ecosystem',
      },
      category: 'edtech',
      period: '2026',
      url: 'https://madariq.com/',
      imageUrl: '/images/projects/madariq.png',
      description: {
        ar: 'منصة تعليمية حديثة تقدم مسارات تدريبية ومحتوى تفاعلياً للطلاب والمتعلمين.',
        en: 'A modern educational platform delivering structured courses and interactive learning.',
      },
      highlights: {
        ar: [
          'اختبار تدفق التسجيل والدورات والاختبارات الإلكترونية.',
          'التحقق من توافق الواجهة وسرعة الاستجابة عبر المتصفحات.',
        ],
        en: [
          'Tested enrollment flows, course playback, and assessment modules.',
          'Verified cross-browser UI consistency and responsiveness.',
        ],
      },
      tools: ['EdTech QA', 'Manual Testing', 'Cross-Browser', 'UI/UX'],
      metrics: { ar: 'تجربة تعليمية خالية من الأعطال', en: 'Smooth Learning Workflows' },
      featured: false,
    },
    {
      id: 'proj-rafeeq',
      title: {
        ar: 'رفيق الدراسة — منصة المعلمين والطلاب',
        en: 'Rafeq Aldrasa — Tutoring Platform',
      },
      subtitle: {
        ar: 'اختيار المعلم المناسب وحجز الدروس',
        en: 'Connect with Qualified Tutors',
      },
      category: 'edtech',
      period: '2025 – 2026',
      url: 'https://rafeeq-alderasa.com/',
      imageUrl: '/images/projects/rafeeq.png',
      description: {
        ar: 'منصة تعليمية تساعد الطلاب على اختيار المعلم المناسب وحجز الحصص ومتابعة الدراسة.',
        en: 'An educational platform connecting students with qualified tutors for scheduled lessons.',
      },
      highlights: {
        ar: [
          'اختبار البحث عن المعلمين، جدولة الحصص، ونظام الحجوزات.',
          'فحص استجابات الخادم والتأكد من دقة المواعيد.',
        ],
        en: [
          'Tested tutor discovery, lesson scheduling, and booking workflows.',
          'Validated backend responses and timezone/schedule accuracy.',
        ],
      },
      tools: ['Manual Testing', 'Postman API', 'Regression', 'Jira'],
      metrics: { ar: 'دقة مسارات الحجز والجدولة', en: 'Verified Scheduling & Booking' },
      featured: false,
    },
    {
      id: 'proj-alfplus',
      title: {
        ar: 'ألف بلس — منصة تعليم إلكتروني',
        en: 'Alf Plus — E-Learning Platform',
      },
      subtitle: {
        ar: 'جلسات مباشرة وتتبع تقدم الطلاب',
        en: 'Interactive Peer Tutoring & Live Classes',
      },
      category: 'edtech',
      period: '2026',
      url: 'https://alf-plus.tharadtech.com/',
      imageUrl: '/images/projects/alfplus.png',
      description: {
        ar: 'منصة تعليم إلكتروني تفاعلية تربط الطلاب بمعلمين أقران مؤهلين عبر جلسات مباشرة ودروس مسجلة.',
        en: 'An interactive e-learning platform connecting students with qualified peer tutors.',
      },
      highlights: {
        ar: [
          'اختبار الجلسات المباشرة والدروس المسجلة ومسارات تتبع تقدم الطلاب بدقة.',
          'توثيق مشكلات سهولة الاستخدام والوظائف والتحقق من إصلاحها قبل كل إطلاق.',
        ],
        en: [
          'Tested live sessions, recorded classes, and student progress tracking workflows.',
          'Reported usability and functional issues and verified fixes before release.',
        ],
      },
      tools: ['Manual Testing', 'Live Flow QA', 'Bug Verification', 'Jira'],
      metrics: { ar: 'تدفق سلس للجلسات المباشرة', en: 'Verified Live & Progress Flows' },
      featured: false,
    },
    {
      id: 'proj-tasharok',
      title: {
        ar: 'تشارك — النقل المدرسي الآمن',
        en: 'Tasharok — Safe School Transport',
      },
      subtitle: {
        ar: 'تنظيم وتتبع رحلات النقل المدرسي',
        en: 'School Bus & Student Safety Platform',
      },
      category: 'mobile',
      period: '2026',
      url: 'https://tasharok.tharadtech.com/',
      imageUrl: '/images/projects/tasharok.svg',
      description: {
        ar: 'منصة متكاملة لمتابعة رحلات النقل المدرسي وضمان أمان الطلاب وتواصل أولياء الأمور لحظياً.',
        en: 'An integrated platform for managing school transport routes, live tracking, and parent alerts.',
      },
      highlights: {
        ar: [
          'اختبار مسارات تتبع الرحلات وتنبيهات الصعود والنزول عبر مختلف الأجهزة.',
          'مراجعة سهولة الاستخدام لأولياء الأمور والمشرفين.',
        ],
        en: [
          'Tested live route tracking and pickup/drop-off notifications across devices.',
          'Performed usability and functional QA across parent and supervisor flows.',
        ],
      },
      tools: ['Mobile QA', 'Usability Testing', 'Regression', 'Cross-Device'],
      metrics: { ar: 'موثوقية عالية لتنبيهات الرحلات', en: 'Reliable Real-Time Trip Alerts' },
      featured: false,
    },
    {
      id: 'proj-salon',
      title: {
        ar: 'صالون — منصة حجز الصالونات والتجميل',
        en: 'Salon — Beauty & Salon Booking App',
      },
      subtitle: {
        ar: 'حجز مواعيد الصالونات والخدمات التجميلية',
        en: 'Salon Discovery & Appointment Booking',
      },
      category: 'mobile',
      period: '2025 – 2026',
      url: 'https://salon.tharadtech.com/ar',
      imageUrl: '/images/projects/salon.png',
      description: {
        ar: 'تطبيق ومنصة لحجز مواعيد الصالونات والخدمات التجميلية وإدارة الحجوزات بسهولة.',
        en: 'A beauty & salon booking platform for discovering salons and scheduling appointments.',
      },
      highlights: {
        ar: [
          'اختبار البحث عن الصالونات، اختيار الخدمات، وتأكيد المواعيد.',
          'إجراء اختبارات التوافق والوظائف الأساسية قبل الإطلاق.',
        ],
        en: [
          'Tested salon discovery, service selection, and appointment confirmations.',
          'Executed functional and cross-device QA checks prior to launch.',
        ],
      },
      tools: ['Mobile QA', 'Booking Flow QA', 'Functional Testing'],
      metrics: { ar: 'تدفق حجز مستقر وسريع', en: 'Verified Booking Experience' },
      featured: false,
    },
    {
      id: 'proj-hr',
      title: {
        ar: 'HR — نظام إدارة الموارد البشرية والمنصات',
        en: 'HR — Workforce & Platform Management',
      },
      subtitle: {
        ar: 'إدارة الموظفين والحضور والمنصات',
        en: 'Employee & Operations Management System',
      },
      category: 'web',
      period: '2026',
      url: 'https://hr.tharadtech.com/',
      imageUrl: '/images/projects/hr.webp',
      description: {
        ar: 'منصة متكاملة لإدارة الموارد البشرية وشؤون الموظفين وسير العمل الإداري.',
        en: 'A comprehensive HR platform for managing teams, attendance, and operational workflows.',
      },
      highlights: {
        ar: [
          'اختبار صلاحيات المستخدمين وسير العمل الإداري وتقارير الموظفين.',
          'التحقق من سلامة البيانات المدخلة واستجابات الـ API.',
        ],
        en: [
          'Tested role-based permissions, HR workflows, and reporting modules.',
          'Validated data integrity and API error handling.',
        ],
      },
      tools: ['Web QA', 'SQL Validation', 'Postman API', 'System Testing'],
      metrics: { ar: 'دقة الصلاحيات وسير العمل', en: 'Verified RBAC & Workflows' },
      featured: false,
    },
    {
      id: 'proj-tharad',
      title: {
        ar: 'Tharad Tech — الموقع الرسمي للشركة',
        en: 'Tharad Tech — Corporate Website',
      },
      subtitle: {
        ar: 'الواجهة الرقمية لشركة ثراد تيك للحلول البرمجية',
        en: 'Software Solutions & Digital Products Studio',
      },
      category: 'web',
      period: '2026',
      url: 'https://www.tharadtech.com/',
      imageUrl: '/images/projects/tharad.png',
      description: {
        ar: 'الموقع الرسمي لشركة Tharad Tech لعرض خدمات تطوير البرمجيات والحلول الرقمية.',
        en: 'The official corporate website of Tharad Tech showcasing software engineering services.',
      },
      highlights: {
        ar: [
          'مراجعة جودة الواجهة وتوافقها عبر المتصفحات وأحجام الشاشات المختلفة.',
          'التحقق من سرعة التحميل وسلامة الروابط ونماذج التواصل.',
        ],
        en: [
          'Verified cross-browser UI consistency and responsive breakpoints.',
          'Checked link integrity, contact forms, and RTL/LTR rendering.',
        ],
      },
      tools: ['UI/UX QA', 'Responsive Testing', 'Cross-Browser'],
      metrics: { ar: 'توافق كامل على جميع الشاشات', en: '100% Responsive & Verified' },
      featured: false,
    },
    {
      id: 'proj-wasalnak',
      title: {
        ar: 'وصلناك (Wasalnak) — تطبيق التوصيل والخدمات',
        en: 'Wasalnak — Delivery & Logistics System',
      },
      subtitle: {
        ar: 'نظام إدارة الطلبات والتوصيل (تطبيق داخلي)',
        en: 'Order Dispatch & Delivery Operations',
      },
      category: 'mobile',
      period: '2026',
      imageUrl: '/images/projects/tharad.png',
      description: {
        ar: 'منظومة لإدارة عمليات التوصيل والطلبات وربط السائقين بالعملاء بكفاءة عالية.',
        en: 'A delivery and logistics system streamlining order dispatch and driver tracking.',
      },
      highlights: {
        ar: [
          'اختبار دورة حياة الطلبات وحالات التوصيل عبر الـ API والتطبيق.',
          'توثيق العيوب والتحقق من استقرار الأداء قبل كل تحديث.',
        ],
        en: [
          'Tested order lifecycle states, dispatch APIs, and mobile workflows.',
          'Logged defects in Jira and verified fixes across releases.',
        ],
      },
      tools: ['API Testing', 'Mobile QA', 'Jira', 'Regression'],
      metrics: { ar: 'اختبار شامل لدورة التوصيل', en: 'Verified Dispatch & Order Flow' },
      featured: false,
    },
  ],

  skills: [
    {
      id: 'sk-manual',
      name: { ar: 'الاختبار اليدوي (Manual Testing)', en: 'Manual Testing' },
      category: 'testing',
      level: 96,
      visible: true,
    },
    {
      id: 'sk-api',
      name: { ar: 'اختبار API عبر Postman', en: 'API Testing (Postman)' },
      category: 'api_db',
      level: 92,
      visible: true,
    },
    {
      id: 'sk-sql',
      name: { ar: 'التحقق من قواعد البيانات (SQL)', en: 'SQL Database Validation' },
      category: 'api_db',
      level: 88,
      visible: true,
    },
    {
      id: 'sk-jira',
      name: { ar: 'Jira وتتبع الأخطاء', en: 'Jira & Bug Tracking' },
      category: 'tools',
      level: 95,
      visible: true,
    },
    {
      id: 'sk-tcd',
      name: { ar: 'تصميم حالات الاختبار', en: 'Test Case Design' },
      category: 'testing',
      level: 94,
      visible: true,
    },
    {
      id: 'sk-reg',
      name: { ar: 'الاختبار الوظيفي والتراجع (Regression)', en: 'Functional & Regression Testing' },
      category: 'testing',
      level: 95,
      visible: true,
    },
    {
      id: 'sk-sys',
      name: { ar: 'اختبار النظام (System Testing)', en: 'System Testing' },
      category: 'testing',
      level: 90,
      visible: true,
    },
    {
      id: 'sk-ui',
      name: { ar: 'اختبار الواجهة وسهولة الاستخدام', en: 'UI & Usability Testing' },
      category: 'testing',
      level: 92,
      visible: true,
    },
    {
      id: 'sk-cross',
      name: { ar: 'الاختبار عبر الأجهزة (Cross-Device)', en: 'Cross-Device Testing' },
      category: 'tools',
      level: 91,
      visible: true,
    },
    {
      id: 'sk-agile',
      name: { ar: 'منهجية Agile / Scrum', en: 'Agile / Scrum' },
      category: 'methodology',
      level: 90,
      visible: true,
    },
  ],

  messages: [
    {
      id: 'msg-1',
      name: 'Ahmed Mansour',
      email: 'ahmed.m@techventures.sa',
      subject: 'Senior QA Opportunity — Fintech Mobile App',
      message:
        'Hi Elsaeed, we were impressed by your API & SQL validation experience at Hafah and Tharad Tech. Would love to schedule a quick intro call this week!',
      createdAt: '2026-11-28T14:20:00Z',
      read: false,
    },
    {
      id: 'msg-2',
      name: 'سارة عبد الرحمن',
      email: 'sara@edutech.eg',
      subject: 'استفسار عن مراجعة جودة منصة تعليمية',
      message:
        'مرحباً أستاذ السعيد، شاهدنا عملك على منصة ألف بلس ونحتاج مهندس QA لمراجعة إصدار جديد قبل الإطلاق. هل أنت متاح للعمل الجزئي؟',
      createdAt: '2026-11-26T09:45:00Z',
      read: true,
    },
  ],

  portraitSettings: {
    warpEnabled: true,
    warpIntensity: 1.0,
    dockOnScroll: true,
    idleSleepEnabled: true,
  },

  analytics: {
    profileViews: 1428,
    cvDownloads: 186,
    portraitInteractions: 642,
    weeklyViews: [
      { day: 'Sat', views: 140 },
      { day: 'Sun', views: 195 },
      { day: 'Mon', views: 248 },
      { day: 'Tue', views: 210 },
      { day: 'Wed', views: 275 },
      { day: 'Thu', views: 190 },
      { day: 'Fri', views: 170 },
    ],
  },
};
