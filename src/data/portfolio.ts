export type Language = 'en' | 'id';

export type ProjectCategory = 'all' | 'dunia-games' | 'ai-workflow' | 'healthtech' | 'fintech';

export interface CaseStudy {
  id: string;
  title: { en: string; id: string };
  clientType: { en: string; id: string };
  category: Exclude<ProjectCategory, 'all'>;
  statusBadge: string;
  period: string;
  summary: { en: string; id: string };
  focusHighlight: { en: string; id: string };
  tags: string[];
  details: {
    context: { en: string; id: string };
    approach: { en: string[]; id: string[] };
    highlights: { en: string[]; id: string[] };
    takeaway: { en: string; id: string };
  };
}

export interface ExperienceItem {
  id: 'salt' | 'gue' | 'acc';
  role: string;
  company: string;
  employmentType: string;
  period: string;
  location: string;
  highlights: { en: string[]; id: string[] };
  tags: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface ActivityItem {
  role: { en: string; id: string };
  organization: string;
  period: string;
  category: { en: string; id: string };
  summary: { en: string; id: string };
}

export interface SkillGroup {
  id: string;
  title: { en: string; id: string };
  subtitle: { en: string; id: string };
  icon: 'gamepad' | 'bot' | 'sparkles' | 'clipboard';
  items: string[];
}

/**
 * ============================================================================
 * MATHIAS SEBASTIAN — VERIFIED PORTFOLIO DATA
 * Ringkas, jujur, mudah dibaca HR & non-teknis, dan siap dipertanggungjawabkan saat interview.
 * ============================================================================
 */
export const PROFILE = {
  name: 'Mathias',
  fullName: 'Mathias Sebastian',
  initials: 'MS',
  brandMark: 'MathiasS',
  role: {
    en: 'Software Quality Assurance',
    id: 'Software Quality Assurance',
  },
  subRole: {
    en: 'Playwright · Maestro · AI-Assisted QA',
    id: 'Playwright · Maestro · AI-Assisted QA',
  },
  location: 'Jakarta, Indonesia',
  availability: {
    en: 'QA Analyst at SALT · 3+ Years Experience',
    id: 'QA Analyst di SALT · Pengalaman 3+ Tahun',
  },
  avatarUrl: './profile.jpg',
  email: 'mathiassbastian@gmail.com',
  socials: {
    linkedin: 'https://www.linkedin.com/in/mathiassebastian/',
  },
  bio: {
    en: 'Quality Assurance with 3+ years of experience ensuring smooth Web and Mobile releases. I combine manual testing, Playwright & Maestro automation, and practical AI workflows (n8n + Gemini) to work faster without sacrificing quality.',
    id: 'Quality Assurance dengan pengalaman 3+ tahun dalam menjaga kualitas rilis Web dan Mobile. Saya menggabungkan manual testing, otomasi Playwright & Maestro, serta alur kerja AI (n8n + Gemini) agar proses QA lebih cepat dan tetap teliti.',
  },
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'dunia-games-telkomsel',
    title: {
      en: 'Dunia Games — Web & Mobile Platform',
      id: 'Dunia Games — Platform Web & Mobile',
    },
    clientType: {
      en: 'SALT · Telkomsel',
      id: 'SALT · Telkomsel',
    },
    category: 'dunia-games',
    statusBadge: 'Playwright & Maestro',
    period: 'Sep 2023 — Present',
    summary: {
      en: 'Testing Telkomsel’s gaming news & top-up platform across Web and Mobile, plus building Playwright (JS) web regression and Maestro (TS) mobile UI flows.',
      id: 'Menguji platform berita & top-up game milik Telkomsel di Web dan Mobile, serta membangun otomasi regresi Playwright (JS) dan Maestro (TS).',
    },
    focusHighlight: {
      en: 'Collaborated with Telkomsel QA on Scrum releases',
      id: 'Kolaborasi langsung dengan tim QA Telkomsel di setiap rilis Scrum',
    },
    tags: ['Playwright (JS)', 'Maestro (TS)', 'Manual QA', 'Jira', 'Qase'],
    details: {
      context: {
        en: 'Dunia Games is Telkomsel’s gaming news portal and game top-up shop where I have worked across Operations (Ops) QA and Development QA—transitioning from Agile & Mini Sprint cycles to the current Waterfall release workflow.',
        id: 'Dunia Games adalah portal berita dan toko top-up game milik Telkomsel tempat saya berpengalaman di peran QA Operasional (Ops) maupun QA Development—mulai dari siklus Agile & Mini Sprint hingga alur rilis Waterfall saat ini.',
      },
      approach: {
        en: [
          'Previously handled Ops QA (5-day Mini Sprint): partnered with PM and developers to resolve client-reported bugs and fast business updates (such as banner upload adjustments and minor enhancements).',
          'Experienced in Agile Feature Development (10-day sprint): involved from Grooming & Sprint Planning, Test Case creation, SIT with developers, UAT (Telkomsel) & FUT support, Security/Pentest support, Deployment, and Transfer Knowledge to Ops.',
          'Currently handling Development QA (Waterfall): executing structured end-to-end verification and Jira bug ticketing after development completion.',
          'Implemented Playwright (JS) web regression automation and explored Maestro (TS) for Android UI automation.',
        ],
        id: [
          'Pernah menangani QA Ops (Mini Sprint 5 hari kerja): berkolaborasi cepat bersama PM & developer untuk menangani komplain/bug klien serta update bisnis minor (seperti perubahan upload banner).',
          'Berpengalaman di QA Development Agile (sprint 10 hari kerja): terlibat sejak Grooming & Sprint Planning, pembuatan Test Case, SIT bersama dev, support UAT (Telkomsel), FUT & Security/Pentest, Deployment, hingga Transfer Knowledge ke tim Ops.',
          'Saat ini menangani QA Development (Waterfall): menjalankan pengujian menyeluruh dan pelaporan tiket Jira secara terstruktur setelah tahap development selesai.',
          'Menerapkan otomasi regresi web Playwright (JS) serta mengeksplorasi otomasi UI mobile Android dengan Maestro (TS).',
        ],
      },
      highlights: {
        en: [
          'Collaborated closely with Telkomsel’s internal QA team across SIT, UAT, FUT, and Security/Pentest readiness.',
          'Maintained disciplined Jira defect tracking across Ops, Agile, and Waterfall cycles.',
        ],
        id: [
          'Berkolaborasi erat dengan tim QA internal Telkomsel dari SIT, UAT, FUT, hingga kebutuhan Security/Pentest.',
          'Menjaga pencatatan tiket bug Jira secara rapi di seluruh siklus Ops, Agile, maupun Waterfall.',
        ],
      },
      takeaway: {
        en: 'Hands-on experience across Ops, Agile, and Waterfall makes it easy to adapt to any engineering release rhythm.',
        id: 'Pengalaman langsung di Ops, Agile, dan Waterfall membuat saya mudah beradaptasi dengan ritme rilis tim mana pun.',
      },
    },
  },
  {
    id: 'teman-bumil-diabetes',
    title: {
      en: 'Teman Bumil & Teman Diabetes',
      id: 'Teman Bumil & Teman Diabetes',
    },
    clientType: {
      en: 'PT Global Urban Esensial · Healthcare',
      id: 'PT Global Urban Esensial · Kesehatan',
    },
    category: 'healthtech',
    statusBadge: 'Mobile QA & UAT',
    period: 'Mar 2023 — Aug 2023',
    summary: {
      en: 'Owned manual QA, test case design, UAT, smoke, and regression testing during deployments for two popular Indonesian health apps.',
      id: 'Menangani manual QA, penyusunan test case, UAT, smoke, dan regression testing saat deployment untuk dua aplikasi kesehatan populer di Indonesia.',
    },
    focusHighlight: {
      en: 'Structured test management in Jira & Zephyr with Figma/Firebase',
      id: 'Manajemen test rapi di Jira & Zephyr bersama Figma dan Firebase',
    },
    tags: ['Mobile QA', 'Jira & Zephyr', 'UAT', 'Firebase', 'Figma'],
    details: {
      context: {
        en: 'Teman Bumil (pregnancy companion) and Teman Diabetes (blood sugar & medication tracker) support daily health habits for users across Indonesia.',
        id: 'Teman Bumil (pendamping kehamilan) dan Teman Diabetes (pemantau gula darah & obat) membantu kebutuhan kesehatan harian pengguna di Indonesia.',
      },
      approach: {
        en: [
          'Designed positive and negative test cases managed in Jira and Zephyr.',
          'Checked UI & feature accuracy against Figma, Adobe XD, and Confluence specs.',
          'Ran UAT, Smoke, and Regression testing during deployments in Scrum sprints.',
        ],
        id: [
          'Merancang test case positif & negatif menggunakan Jira dan Zephyr.',
          'Memastikan kesesuaian tampilan & fitur terhadap desain di Figma, Adobe XD, dan Confluence.',
          'Menjalankan UAT, Smoke, dan Regression testing saat deployment dalam siklus Scrum.',
        ],
      },
      highlights: {
        en: [
          'Used Firebase for build checks and collaborated closely with mobile developers.',
          'Explored mobile automation fundamentals using Appium and WebdriverIO.',
        ],
        id: [
          'Memanfaatkan Firebase untuk pengecekan build dan berkolaborasi erat dengan tim mobile developer.',
          'Mengeksplorasi dasar automation mobile menggunakan Appium dan WebdriverIO.',
        ],
      },
      takeaway: {
        en: 'Consistent test discipline ensures everyday healthcare apps stay dependable.',
        id: 'Disiplin pengujian yang konsisten menjaga aplikasi kesehatan tetap dapat diandalkan.',
      },
    },
  },
  {
    id: 'astra-credit-companies',
    title: {
      en: 'Astra Credit Companies (ACC)',
      id: 'Astra Credit Companies (ACC)',
    },
    clientType: {
      en: 'ACC (Now Berijalan) · Finance',
      id: 'ACC (Kini Berijalan) · Finansial',
    },
    category: 'fintech',
    statusBadge: 'Manual & Katalon',
    period: 'Jan 2021 — Jan 2022',
    summary: {
      en: 'Conducted manual and automation testing (Katalon Studio & UiPath) for ACC websites and applications during a 1-year QA internship.',
      id: 'Menjalankan manual dan automation testing (Katalon Studio & UiPath) untuk website serta aplikasi ACC selama 1 tahun magang QA.',
    },
    focusHighlight: {
      en: 'Aligned test execution with PO, PM & Developers',
      id: 'Pengujian selaras dengan kebutuhan PO, PM & Developer',
    },
    tags: ['Katalon Studio', 'UiPath', 'Jira & Trello', 'Zeplin'],
    details: {
      context: {
        en: 'Financial services platforms require accurate data handling and strict alignment with business rules.',
        id: 'Platform layanan finansial menuntut ketepatan data dan kesesuaian ketat terhadap aturan bisnis.',
      },
      approach: {
        en: [
          'Designed and ran test cases aligned with Product Owner, Product Manager, and Developer specs.',
          'Tested websites and apps manually and with Katalon Studio & UiPath.',
          'Managed tasks and UI references using Jira, Trello, Monday, and Zeplin.',
        ],
        id: [
          'Menyusun dan menjalankan test case sesuai requirement Product Owner, Product Manager, dan Developer.',
          'Melakukan pengujian manual dan otomasi menggunakan Katalon Studio & UiPath.',
          'Mengelola tugas dan referensi desain lewat Jira, Trello, Monday, dan Zeplin.',
        ],
      },
      highlights: {
        en: [
          'Handled system test data preparation and built strong enterprise QA fundamentals.',
        ],
        id: [
          'Menyiapkan data uji sistem dan membangun fondasi kuat di alur kerja QA skala enterprise.',
        ],
      },
      takeaway: {
        en: 'A strong early foundation in structured testing carries into every product I test.',
        id: 'Fondasi kuat di pengujian terstruktur menjadi bekal utama di setiap produk yang saya tangani.',
      },
    },
  },
  {
    id: 'ai-assisted-qa-workflow',
    title: {
      en: 'AI-Assisted Test Case Initiative (n8n + Gemini)',
      id: 'Inisiatif Pembuatan Test Case dengan AI (n8n + Gemini)',
    },
    clientType: {
      en: 'QA Initiative · Workflow Optimization',
      id: 'Inisiatif QA · Optimasi Alur Kerja',
    },
    category: 'ai-workflow',
    statusBadge: 'AI Initiative',
    period: '2025 — 2026',
    summary: {
      en: 'Built an n8n + Gemini workflow to draft structured positive & negative test cases faster for Jira, freeing more time for real exploratory testing.',
      id: 'Membangun workflow n8n + Gemini untuk menyusun draf test case positif & negatif lebih cepat ke Jira, sehingga lebih banyak waktu fokus mencari bug nyata.',
    },
    focusHighlight: {
      en: 'Faster test case preparation with Human-in-the-Loop QA review',
      id: 'Persiapan test case lebih cepat dengan validasi penuh dari QA',
    },
    tags: ['n8n', 'Gemini AI', 'Test Cases', 'Jira'],
    details: {
      context: {
        en: 'Writing repetitive test cases from scratch in tight sprints takes time away from deeper exploratory testing.',
        id: 'Menulis test case berulang dari nol saat sprint padat menyita waktu untuk exploratory testing.',
      },
      approach: {
        en: [
          'Built an n8n workflow connected to Gemini to convert feature requirements into structured test case drafts.',
          'Standardized fields (Precondition, Steps, Expected Result) so drafts are ready for Jira and Qase.',
          'Reviewed every generated case manually to refine edge cases and remove irrelevant noise.',
        ],
        id: [
          'Membangun workflow n8n yang terhubung ke Gemini untuk mengubah requirement menjadi draf test case terstruktur.',
          'Menyeragamkan format (Precondition, Steps, Expected Result) agar siap dimasukkan ke Jira dan Qase.',
          'Meninjau setiap hasil secara manual untuk menambah edge case nyata dan menyaring yang tidak relevan.',
        ],
      },
      highlights: {
        en: [
          'Cuts repetitive documentation time while keeping QA judgment fully in control.',
          'Practical, transparent use of AI to elevate everyday QA speed and consistency.',
        ],
        id: [
          'Memangkas waktu dokumentasi berulang sambil tetap menjaga kontrol kualitas di tangan QA.',
          'Pemanfaatan AI yang praktis dan transparan untuk meningkatkan kecepatan kerja QA sehari-hari.',
        ],
      },
      takeaway: {
        en: 'AI accelerates the routine work so QA can focus on thinking critically like real users.',
        id: 'AI mempercepat pekerjaan rutin agar QA bisa lebih fokus berpikir kritis layaknya pengguna nyata.',
      },
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'testing',
    icon: 'gamepad',
    title: { en: 'Manual & Functional QA', id: 'Manual & Functional QA' },
    subtitle: {
      en: 'Web, Mobile & gaming platforms',
      id: 'Pengujian Web, Mobile & platform game',
    },
    items: [
      'Manual Testing',
      'Exploratory Testing',
      'Regression & Smoke',
      'User Acceptance Testing (UAT)',
      'Positive & Negative Cases',
    ],
  },
  {
    id: 'automation',
    icon: 'bot',
    title: { en: 'Web & Mobile Automation', id: 'Otomasi Web & Mobile' },
    subtitle: {
      en: 'Practical regression & UI automation',
      id: 'Otomasi regresi & UI yang praktis',
    },
    items: [
      'Playwright (JavaScript)',
      'Maestro (TypeScript)',
      'Katalon Studio',
      'UiPath',
      'Appium (Exploration)',
    ],
  },
  {
    id: 'ai-qa',
    icon: 'sparkles',
    title: { en: 'AI-Assisted QA', id: 'Optimasi QA dengan AI' },
    subtitle: {
      en: 'Smart AI workflows for daily QA speed',
      id: 'Alur kerja AI untuk efisiensi kerja QA',
    },
    items: [
      'n8n Workflow Automation',
      'Gemini AI for Test Cases',
      'AI-Assisted Documentation',
      'Human-in-the-Loop Review',
    ],
  },
  {
    id: 'tools',
    icon: 'clipboard',
    title: { en: 'Tools & Collaboration', id: 'Tools & Kolaborasi' },
    subtitle: {
      en: 'Organized tracking & Scrum sprints',
      id: 'Pelacakan rapi & kolaborasi Scrum',
    },
    items: ['Jira', 'Qase', 'Zephyr', 'Confluence', 'Firebase', 'Figma', 'Agile & Mini Sprint', 'Waterfall'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'salt',
    role: 'Quality Assurance Analyst',
    company: 'SALT',
    employmentType: 'Full-time',
    period: 'Sep 2023 — Present',
    location: 'Jakarta · Hybrid',
    highlights: {
      en: [
        'Experienced across Ops QA (5-day Mini Sprint for client bugs & quick business updates) and Agile Development QA (10-day sprint: Grooming, SIT, UAT/FUT & Security/Pentest support, Deployment, KT to Ops), and currently handling Development QA under Waterfall for Dunia Games (Telkomsel).',
        'Built Playwright (JS) web regression automation and explored Maestro (TS) mobile UI automation.',
        'Created an n8n + Gemini AI workflow to speed up structured test case drafting for Jira & Qase.',
      ],
      id: [
        'Berpengalaman menangani QA Ops (Mini Sprint 5 hari untuk bug klien & update bisnis cepat) serta QA Development Agile (sprint 10 hari: Grooming, SIT, support UAT/FUT & Security/Pentest, Deployment, KT ke Ops), dan saat ini menangani QA Development dengan alur Waterfall pada Dunia Games (Telkomsel).',
        'Membangun otomasi regresi web Playwright (JS) dan mengembangkan otomasi mobile Maestro (TS).',
        'Membuat workflow AI (n8n + Gemini) untuk mempercepat penyusunan test case ke Jira & Qase.',
      ],
    },
    tags: ['Dunia Games', 'Playwright (JS)', 'Maestro (TS)', 'n8n + AI', 'Jira & Qase'],
  },
  {
    id: 'gue',
    role: 'Quality Assurance Engineer',
    company: 'PT Global Urban Esensial',
    employmentType: 'Full-time',
    period: 'Mar 2023 — Aug 2023',
    location: 'Tangerang Selatan · Hybrid',
    highlights: {
      en: [
        'Tested Teman Bumil and Teman Diabetes mobile apps under Waterfall delivery with structured Jira & Zephyr ticketing.',
        'Executed UAT, Smoke, and Regression testing during deployments alongside Figma, Adobe XD, Confluence, and Firebase.',
      ],
      id: [
        'Menguji aplikasi mobile Teman Bumil dan Teman Diabetes dengan alur Waterfall serta pelaporan tiket rapi di Jira & Zephyr.',
        'Menjalankan UAT, Smoke, dan Regression testing saat deployment bersama Figma, Adobe XD, Confluence, dan Firebase.',
      ],
    },
    tags: ['Teman Bumil', 'Teman Diabetes', 'Jira', 'Zephyr', 'Firebase'],
  },
  {
    id: 'acc',
    role: 'Quality Assurance Engineer',
    company: 'Astra Credit Companies (ACC)',
    employmentType: 'Internship',
    period: 'Jan 2021 — Jan 2022',
    location: 'Yogyakarta · Hybrid',
    highlights: {
      en: [
        'Executed manual and automated tests (Katalon Studio & UiPath) on ACC websites and apps.',
        'Aligned test cases with Product Owners, Product Managers, and Developers using Jira, Trello & Zeplin.',
      ],
      id: [
        'Menjalankan pengujian manual dan otomasi (Katalon Studio & UiPath) di website dan aplikasi ACC.',
        'Menyelaraskan test case dengan PO, PM, dan Developer menggunakan Jira, Trello & Zeplin.',
      ],
    },
    tags: ['Katalon Studio', 'UiPath', 'Jira', 'Trello', 'Zeplin'],
  },
];

export const EDUCATION = {
  university: 'Universitas Atma Jaya Yogyakarta',
  degree: {
    en: "Bachelor's Degree in Informatics",
    id: 'Sarjana (S1) Informatika',
  },
  period: '2017 — 2022',
  gpa: '3.57',
  highlight: {
    en: 'Assistant Lecturer for Database Analysis (~120 students) & Student Staff.',
    id: 'Asisten Dosen Analisis Basis Data (~120 mahasiswa) & Student Staff.',
  },
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'ISQA Conference 2026',
    issuer: 'Indonesian Software Quality Assurance (ISQA)',
    date: 'May 2026',
    url: 'https://verify.isqa.or.id/?id=ISQA-2026-ATT-000571',
  },
  {
    title: 'Training QA Fundamental',
    issuer: 'SALT',
    date: 'Dec 2024',
  },
  {
    title: 'Programming Foundations: Software Testing/QA',
    issuer: 'LinkedIn Learning',
    date: 'Aug 2024',
    url: 'https://www.linkedin.com/learning/certificates/58996787d192f9c06cb71b21ced906a7fbaa5002ad1af6ad4e866651248e7f42/?u=35754684',
  },
  {
    title: 'JMeter: Performance and Load Testing',
    issuer: 'LinkedIn Learning',
    date: 'Aug 2024',
    url: 'https://www.linkedin.com/learning/certificates/fb2b26e32a58305a94a338aeb3a24278e930da38c486e4e2c12bbb7c820e64f7/?trk=share_certificate',
  },
];

export const COMMUNITY_ACTIVITIES: ActivityItem[] = [
  {
    role: { en: 'Assistant Lecturer (Database Analysis)', id: 'Asisten Dosen (Analisis Basis Data)' },
    organization: 'Universitas Atma Jaya Yogyakarta',
    period: '2019',
    category: { en: 'Teaching', id: 'Mengajar' },
    summary: {
      en: 'Guided ~120 students in SQL queries, database design & lab sessions.',
      id: 'Membimbing ~120 mahasiswa dalam praktikum SQL, desain basis data & sesi lab.',
    },
  },
  {
    role: { en: 'Student Staff (Promotion & Admissions)', id: 'Student Staff (Promosi & Admisi)' },
    organization: 'Universitas Atma Jaya Yogyakarta',
    period: '2018 — 2020',
    category: { en: 'Campus', id: 'Kampus' },
    summary: {
      en: 'Promoted UAJY to high schools nationwide and assisted prospective student registrations.',
      id: 'Mempromosikan UAJY ke berbagai SMA di Indonesia serta membantu pendaftaran mahasiswa baru.',
    },
  },
  {
    role: { en: 'Volunteer Teacher', id: 'Relawan Pengajar' },
    organization: 'International Bebras Community',
    period: '2018',
    category: { en: 'Volunteering', id: 'Relawan' },
    summary: {
      en: 'Taught computational thinking at 4 junior high schools & helped run Bebras Challenge events.',
      id: 'Mengajarkan computational thinking di 4 SMP dan membantu penyelenggaraan Bebras Challenge.',
    },
  },
  {
    role: { en: 'Fundraising Committee Leader', id: 'Ketua Divisi Dana Usaha / Sponsor' },
    organization: 'Informatics Festival (UAJY)',
    period: '2017 — 2019',
    category: { en: 'Leadership', id: 'Kepemimpinan' },
    summary: {
      en: 'Led a 9-person sponsorship team achieving the highest fundraising result compared to prior years.',
      id: 'Memimpin tim sponsor beranggotakan 9 orang dengan pencapaian dana tertinggi dibanding tahun sebelumnya.',
    },
  },
  {
    role: { en: 'Fundraising Committee & Active Member', id: 'Divisi Dana Usaha & Anggota Aktif' },
    organization: 'HIMAFORKA & Garuda Katolik (UAJY)',
    period: '2017 — 2021',
    category: { en: 'Organization', id: 'Organisasi' },
    summary: {
      en: 'Contributed to Informatics student association initiatives and campus community events.',
      id: 'Aktif dalam himpunan mahasiswa Informatika (HIMAFORKA) serta kegiatan komunitas kampus.',
    },
  },
  {
    role: { en: 'Events & Youth Leadership', id: 'Kepemudaan & Kepanitiaan' },
    organization: 'OMK Keluarga Kudus Cibinong & TKPP MNPK',
    period: '2014 — 2017',
    category: { en: 'Community', id: 'Komunitas' },
    summary: {
      en: 'Coordinated youth sports/events and served in the school Scout Rover Council.',
      id: 'Mengelola kegiatan kepemudaan, olahraga, serta aktif di dewan kepramukaan sekolah.',
    },
  },
];

export const UI_COPY = {
  nav: {
    cases: { en: 'Projects', id: 'Proyek' },
    craft: { en: 'How I Work', id: 'Cara Kerja' },
    skills: { en: 'Skills', id: 'Keahlian' },
    experience: { en: 'Experience', id: 'Pengalaman' },
    contact: { en: 'Contact', id: 'Kontak' },
  },
  hero: {
    ctaPrimary: { en: 'View Projects', id: 'Lihat Proyek' },
    ctaSecondary: { en: 'Get in Touch', id: 'Hubungi Saya' },
  },
  sections: {
    casesTag: { en: 'SELECTED WORK & INITIATIVES', id: 'PROYEK & INISIATIF' },
    casesTitle: { en: 'Products I Helped Ship', id: 'Produk & Inisiatif QA' },
    casesSubtitle: {
      en: 'Real platforms across gaming, healthcare, and finance — plus my AI workflow initiative.',
      id: 'Produk nyata di bidang gaming, kesehatan, dan finansial — ditambah inisiatif optimasi QA dengan AI.',
    },
    craftTag: { en: 'HOW I WORK', id: 'CARA SAYA BEKERJA' },
    craftTitle: { en: 'QA Methodologies, Bug Reports & AI', id: 'Metodologi QA, Bug Report & AI' },
    craftSubtitle: {
      en: 'Hands-on across Agile (10-day Dev), Mini Sprint (5-day Ops), and Waterfall — backed by complete Jira bug reports and AI-assisted test case drafting.',
      id: 'Berpengalaman di Agile (Dev 10 hari), Mini Sprint (Ops 5 hari), dan Waterfall — didukung bug report Jira yang lengkap serta inisiatif AI.',
    },
    skillsTag: { en: 'TOOLKIT', id: 'KEAHLIAN' },
    skillsTitle: { en: 'Skills & Tools', id: 'Keahlian & Tools' },
    expTag: { en: 'EXPERIENCE', id: 'PENGALAMAN' },
    expTitle: { en: 'Work History', id: 'Pengalaman Kerja' },
    eduTag: { en: 'EDUCATION & CERTIFICATIONS', id: 'PENDIDIKAN & SERTIFIKASI' },
    eduTitle: { en: 'Education & Credentials', id: 'Pendidikan & Sertifikasi' },
    contactTag: { en: 'CONTACT', id: 'KONTAK' },
    contactTitle: {
      en: "Let's talk about software quality.",
      id: 'Mari berdiskusi seputar kualitas produk.',
    },
    contactSubtitle: {
      en: 'Open to Quality Assurance opportunities, automation collaboration, or sharing QA practices.',
      id: 'Terbuka untuk peluang Quality Assurance, kolaborasi otomasi, atau diskusi seputar QA.',
    },
  },
};
