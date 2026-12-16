const slidesFor = (slug, indices, labels) =>
  indices.map((i, n) => ({
    src: `/images/projects/${slug}-${i}.png`,
    label: labels[n] ?? `Slide ${n + 1}`,
  }));

export const WORK_SECTION = {
  eyebrow: 'Work',
  title: 'Products, not just pages.',
  right: 'What each one solves, what I decided, and where AI helped.',
  earlier: 'Earlier work',
};

export const PROJECTS = [
  {
    id: 'husun',
    title: 'Husun Institute',
    category: 'Learning platform',
    year: 2026,
    pill: { tone: 'accent', label: 'Live' },
    tag: 'Runs an Islamic sciences institute online: admissions, live lectures, exams, grades, and staff work.',
    overview:
      'Three Arabic-first apps (public site, student dashboard, and staff admin) on **one 28-module API**. I took it from written analysis to production.',
    decisions: [
      'Wrote the rules and use cases first, then built against them.',
      'Hosted live lectures on our own server, so there is no paid video service.',
      'Kept each rule in one place on the server, shared by all three apps.',
    ],
    meta: {
      role: 'Full cycle: analysis to production',
      stack: ['Next.js', 'React', 'NestJS', 'PostgreSQL', 'Socket.IO', 'Docker'],
      ai: 'AI built to my written briefs; a separate AI reviewer checked each module',
    },
    slides: slidesFor(
      'husun',
      [1, 3, 4, 5, 6, 7, 8, 9, 2],
      [
        'Home',
        'Student home',
        'Subject',
        'Calendar',
        'Progress',
        'Admin overview',
        'Live lectures',
        'Roles',
        'Programs',
      ]
    ),
    actions: [{ kind: 'live', href: 'https://husun-institute.com/', label: 'Visit site' }],
  },
  {
    id: 'twindix-ai',
    title: 'Twindix Benchmark & Career Finder',
    category: 'AI products',
    year: 2026,
    pill: { tone: 'accent', label: 'AI inside' },
    tag: 'AI builds a benchmark for a job, and matches people to careers that fit their assessment.',
    overview:
      'I built the interfaces and **connected the AI services** to the platform. The AI models themselves are separate Twindix services.',
    decisions: [
      'The browser never calls the AI directly; requests go through our API.',
      'A benchmark shared with other people is never overwritten by a new AI result.',
      'Slow or failed AI answers give the user a clear message, not a broken page.',
    ],
    meta: {
      role: 'Frontend and AI integration',
      stack: ['React', 'Material UI', 'Laravel', 'AI service APIs'],
      ai: 'Part of the product itself',
    },
    slides: [
      ...slidesFor('twindix-benchmark', [2, 3], ['Benchmark admin', 'Benchmark builder']),
      ...slidesFor('careerfinder', [3, 4], ['Career Finder profile', 'Job Bar code']),
    ],
    actions: [
      { kind: 'live', href: 'https://benchmark.twindix.com/benchmark', label: 'Benchmark' },
      { kind: 'live', href: 'https://careerfinder.twindix.com/login', label: 'Career Finder' },
    ],
  },
  {
    id: 'egypto',
    title: 'Egypto Marketplace',
    category: 'Multi-vendor e-commerce',
    year: 2026,
    pill: { tone: 'accent', label: 'Live' },
    tag: 'One marketplace for many Egyptian vendors, with panels for admins, vendors, and delivery couriers.',
    overview:
      'I designed the UI/UX and built the storefront, the **three role-based panels**, and the API behind them. Couriers accept deliveries and follow their history and earnings in their own panel.',
    decisions: [
      'One cart, split into a separate order for each vendor at checkout.',
      'One app for all three panels, opened by role.',
      'Slow work such as payouts and e-invoices runs in background jobs.',
    ],
    meta: {
      role: 'UI/UX design and full-stack',
      stack: ['Next.js', 'React', 'Fastify', 'MySQL', 'Redis', 'BullMQ'],
      ai: 'AI-assisted coding, with my own module and security checklists',
      note: 'Admin charts show sample data',
    },
    slides: slidesFor(
      'egypto',
      [1, 2, 3, 4, 5, 6, 7, 8],
      [
        'Home',
        'Featured products',
        'Admin overview',
        'Order reports',
        'User reports',
        'Subscription reports',
        'Vendor plans',
        'Vendor panel',
      ]
    ),
    actions: [{ kind: 'live', href: 'https://egypto.net/', label: 'Visit site' }],
  },
  {
    id: 'twindix',
    title: 'Twindix Platform',
    category: 'Company website',
    year: 2025,
    pill: { tone: 'accent', label: 'Live' },
    tag: 'The main website of an AI talent-assessment company, and the first thing its clients see.',
    overview:
      'I rebuilt it with React and Next.js and **cut page load time by about 40%**, with a clear path into the assessment products.',
    decisions: [
      'Server-rendered pages for speed and search engines.',
      'Long research content split into short, scannable blocks.',
    ],
    meta: {
      role: 'Frontend',
      stack: ['React', 'Next.js', 'Material UI', 'REST API'],
    },
    slides: slidesFor(
      'twindix',
      [1, 2, 3, 4, 5, 6],
      ['Hero', 'Indicators', 'Job Bar', 'Models', 'Industries', 'Footer']
    ),
    actions: [{ kind: 'live', href: 'https://twindix.com/', label: 'Visit site' }],
  },
  {
    id: 'twindix-performance-indicator',
    title: 'Twindix Performance Indicator',
    category: 'Project management',
    year: 2026,
    pill: { tone: 'accent', label: 'Live' },
    tag: 'Shows software teams what slows their delivery, so they fix causes instead of guessing.',
    overview:
      'I **led the frontend** and contributed to the Laravel API: kanban tasks, blockers, decisions, and sprint analytics such as velocity, burndown, and cycle time.',
    decisions: [
      'Blockers and decisions are tracked next to the tasks they affect.',
      'What each person sees and does depends on their role.',
      'Arabic and English, light and dark, in one interface.',
    ],
    meta: {
      role: 'Frontend lead, backend contributor',
      stack: ['React', 'TypeScript', 'Tailwind CSS', 'Laravel', 'MySQL'],
      ai: 'Claude in daily development, reviewed before merge',
    },
    slides: slidesFor(
      'twindix-performance-indicator',
      [4, 3, 5, 6, 7, 8, 9],
      ['Tasks (Kanban)', 'Projects', 'Blockers', 'Users', 'Teams', 'Red flags', 'Decisions']
    ),
    actions: [{ kind: 'live', href: 'https://linkiks.com/login', label: 'Live demo' }],
  },
];

export const EARLIER_WORK = [
  {
    title: 'Data Nile',
    body: 'Website for hiring data analysts, with editable content.',
    stack: 'React · Laravel · MySQL',
    image: '/images/projects/data-nile-1.png',
    live: 'https://data-nile.baselsherif9.workers.dev/',
    code: 'https://github.com/Bassel610/Data_Nile',
  },
  {
    title: 'PICO',
    body: 'Grocery store demo with cart, checkout, and an admin area.',
    stack: 'React · Vite · Material UI',
    image: '/images/projects/pico-1.png',
    live: 'https://pico.baselsherif9.workers.dev/',
    code: 'https://github.com/Bassel610/PICO',
  },
  {
    title: 'Dalilk',
    body: 'Arabic guide to local shops in Egypt, with an admin dashboard.',
    stack: 'React · Vite',
    image: '/images/projects/dalilk-1.png',
    live: 'https://dalilk.baselsherif9.workers.dev/',
    code: 'https://github.com/Bassel610/Dalilk',
  },
  {
    title: "Lina's Portfolio",
    body: 'Interior designer site whose colours follow each project.',
    stack: 'React · Vite · Swiper',
    image: '/images/projects/linas-portfolio-1.png',
    live: 'https://linas-portfolio.baselsherif9.workers.dev/',
    code: 'https://github.com/Bassel610/linas-portfolio',
  },
];

export const VISIBLE_BY_DEFAULT = 3;
export const SHOW_MORE_STEP = 2;
