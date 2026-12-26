export const PROFILE = {
  name: 'Praveen Lakshan',
  fullName: 'Praveen Lakshan Perera',
  initialsName: 'J. A. P. L. Perera',
  alternateNames: [
    'Praveen Lakshan',
    'Praveen Lakshan Perera',
    'Lakshan Perera',
    'Praveen Perera',
    'J A P L Perera',
    'J. A. P. L. Perera',
  ],
  monogram: 'PL',
  role: 'Software Engineer',
  headlineDisplay: 'Premium Product Engineer',
  kicker: 'Software Engineer • Co-Founder of LexoraTech • Founder of LuckyLabs',
  heroCopy:
    'I build scalable web platforms, native Windows & Android applications, e-commerce ecosystems, and AI-powered experiences with a founder-level product mindset.',
  email: 'praveenlakshan05@gmail.com',
  linkedin: 'https://www.linkedin.com/in/praveen-lakshan-perera/',
  github: 'https://github.com/PraveenLakshan',
  biolink: 'https://bio.link/praveenlakshan',
  siteUrl: 'https://praveen-lakshan-perera.github.io/',
  location: 'Sri Lanka',
  availability: 'Available for product work',
} as const;

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const;

export const HERO_META = [
  {
    title: 'Final-Year',
    subtitle: 'Software Engineering Undergraduate',
  },
  {
    title: 'Co-Founder',
    subtitle: 'LexoraTech & LuckyLabs',
  },
  {
    title: 'AI + Native UI',
    subtitle: 'Web, Mobile & Windows',
  },
] as const;

export const MARQUEE_TECH = [
  { name: 'Next.js', icon: 'devicon-nextjs-plain' },
  { name: 'React', icon: 'devicon-react-original colored' },
  { name: 'TypeScript', icon: 'devicon-typescript-plain colored' },
  { name: 'C#', icon: 'devicon-csharp-plain colored' },
  { name: '.NET 8', icon: 'devicon-dotnetcore-plain colored' },
  { name: 'Kotlin', icon: 'devicon-kotlin-plain colored' },
  { name: 'Java', icon: 'devicon-java-plain colored' },
  { name: 'PHP', icon: 'devicon-php-plain colored' },
  { name: 'Android', icon: 'devicon-android-plain colored' },
  { name: 'SQLite', icon: 'devicon-sqlite-plain colored' },
  { name: 'Tailwind CSS', icon: 'devicon-tailwindcss-original colored' },
  { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
  { name: 'Figma', icon: 'devicon-figma-plain colored' },
] as const;

export const PROFILE_DETAILS = [
  { label: 'Full Name', value: 'Praveen Lakshan Perera (J. A. P. L. Perera)' },
  { label: 'Role', value: 'Software Engineering Undergraduate, Co-Founder of LexoraTech & Creator at LuckyLabs' },
  { label: 'Location', value: 'Sri Lanka' },
  { label: 'Focus', value: 'Full-Stack Web, Native Windows (.NET 8), Mobile (Kotlin), AI Systems & Premium UI/UX' },
  { label: 'Next Milestone', value: 'Pursue MSc in Software Engineering by Late 2028' },
] as const;

export interface PositioningItem {
  id: string;
  title: string;
  description: string;
  accent: 'royal' | 'gold';
  iconName: 'layers' | 'compass' | 'smartphone' | 'bot' | 'sparkles' | 'rocket';
}

export const CORE_POSITIONING: PositioningItem[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack & Native Systems',
    description:
      'Building resilient web platforms, backend APIs, and high-performance native Windows desktop suites with .NET 8, WPF, and Win32 interop.',
    accent: 'royal',
    iconName: 'layers',
  },
  {
    id: 'product',
    title: 'Product Thinking',
    description:
      'Designing software around real user workflows, measurable business value, clarity, and sustainable long-term growth.',
    accent: 'gold',
    iconName: 'compass',
  },
  {
    id: 'mobile',
    title: 'Mobile App Development',
    description:
      'Creating native Android experiences with clean architecture, Kotlin, SQLite persistence, and fluid mobile interactions.',
    accent: 'royal',
    iconName: 'smartphone',
  },
  {
    id: 'ai',
    title: 'AI & Agentic Systems',
    description:
      'Exploring agentic workflows, MCP integrations, generative UI, conversational commerce, and context-aware product assistants.',
    accent: 'gold',
    iconName: 'bot',
  },
  {
    id: 'uiux',
    title: 'Premium UI/UX Design',
    description:
      'Crafting luxury-tech interfaces with royal blue, gold, soft glassmorphism, native Fluent Mica themes, and crisp motion.',
    accent: 'royal',
    iconName: 'sparkles',
  },
  {
    id: 'founder',
    title: 'Founder Mindset',
    description:
      'Operating with ownership, speed of execution, and product craft across LexoraTech and LuckyLabs initiatives.',
    accent: 'gold',
    iconName: 'rocket',
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Desktop' | 'Web' | 'Mobile' | 'AI';
  status: string;
  statusTone: 'live' | 'dev' | 'initiative';
  featured?: boolean;
  role: string;
  description: string;
  highlights: string[];
  tags: string[];
  href: string;
  ctaLabel: string;
  external: boolean;
  iconName: 'cpu' | 'store' | 'toolbox' | 'smartphone' | 'sparkles';
  metric: string;
  accentFrom: string;
  accentTo: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'clervyn',
    title: 'CLERVYN',
    category: 'Desktop',
    status: 'Release v1.0.0',
    statusTone: 'live',
    featured: true,
    role: 'Creator & Systems Architect · LuckyLabs',
    description:
      'Flagship native Windows 10/11 storage intelligence, hardware telemetry, and optimization suite engineered in .NET 8 WPF with zero bloat, 14 integrated desktop workspaces, an interactive radial sunburst visualizer, 55+ verified cache targets, and 100% offline privacy.',
    highlights: [
      'Real-time CPU thermal zones (Win32 PDH) & physical NVMe S.M.A.R.T. health telemetry (IOCTL temperature, wear %, TBW, power-on hours).',
      'Interactive DiskSunburstChart with drill-down, 3-stage SHA-256 duplicate verification, DoD 5220.22-M file shredder, WinSxS DISM cleanup, and WSL2/Docker .vhdx compaction.',
      '4-tier PathSafetyGuard protection, Recycle Bin recovery by default, native Win32 system tray mini-widget, Ctrl+K Command Palette, and Windows 11 DWM Mica Dark/Light sync.',
    ],
    tags: [
      '.NET 8 WPF',
      'C#',
      'Win32 / IOCTL',
      'NVMe S.M.A.R.T.',
      '14 Modules',
      'Zero Telemetry',
    ],
    href: 'https://github.com/PraveenLakshan',
    ctaLabel: 'Explore on GitHub',
    external: true,
    iconName: 'cpu',
    metric: '14 Native Workspaces · 55+ Safe Caches',
    accentFrom: '#0078D4',
    accentTo: '#4CC2FF',
  },
  {
    id: 'lexora-store',
    title: 'Lexora Store',
    category: 'Web',
    status: 'Live Product',
    statusTone: 'live',
    role: 'Co-Founder & Lead Product Engineer',
    description:
      'A curated online store built for desk, school, office, tech, gift, and everyday essentials with island-wide delivery across Sri Lanka.',
    highlights: [
      'Streamlined product discovery, category curation, and mobile-first checkout experience.',
      'Engineered for fast storefront browsing and island-wide Sri Lankan order fulfillment.',
      'Designed with consistent brand hierarchy and conversion-focused product pages.',
    ],
    tags: ['E-Commerce', 'Online Store', 'Secure Checkout', 'Tech Products', 'Sri Lanka'],
    href: 'https://www.lexoratech.store/',
    ctaLabel: 'Visit Lexora Store',
    external: true,
    iconName: 'store',
    metric: 'Island-wide commerce',
    accentFrom: '#1e3a8a',
    accentTo: '#2563eb',
  },
  {
    id: 'lexora-apps',
    title: 'Lexora Apps',
    category: 'Web',
    status: 'Live Platform',
    statusTone: 'live',
    role: 'Co-Founder & Full-Stack Architect',
    description:
      'A browser-based creator and productivity workspace featuring 34+ tools for image editing, video, audio, developer utilities, file conversion, and career workflows.',
    highlights: [
      'Privacy-first architecture executing core utilities directly in the browser without server uploads.',
      'Unified multi-category suite covering 34+ creator, developer, media, and career utilities.',
      'Consistent high-speed interface engineered for zero-friction daily productivity.',
    ],
    tags: ['34+ Tools', 'Creator Suite', 'Productivity', 'Browser-Based', 'Privacy-First'],
    href: 'https://apps.lexoratech.com/',
    ctaLabel: 'Visit Lexora Apps',
    external: true,
    iconName: 'toolbox',
    metric: '34+ instant web tools',
    accentFrom: '#4f46e5',
    accentTo: '#7c3aed',
  },
  {
    id: 'luxenova',
    title: 'Luxenova',
    category: 'Mobile',
    status: 'In Development',
    statusTone: 'dev',
    role: 'Mobile Architect & Kotlin Developer',
    description:
      'A modern Android application project focused on refined mobile UX, reliable local architecture, Kotlin engineering, SQLite integration, and clean app structure.',
    highlights: [
      'Modular Kotlin codebase structured around maintainability and predictable state flows.',
      'Local-first SQLite persistence layer for offline resilience and crisp interaction speed.',
      'Refined native Android UI patterns designed with luxury minimalism.',
    ],
    tags: ['Kotlin', 'Android', 'SQLite', 'Mobile UI', 'Clean Architecture'],
    href: '#contact',
    ctaLabel: 'Discuss Architecture',
    external: false,
    iconName: 'smartphone',
    metric: 'Native Kotlin + SQLite',
    accentFrom: '#0f172a',
    accentTo: '#1e3a8a',
  },
  {
    id: 'nimithi',
    title: 'Nimithi',
    category: 'AI',
    status: 'Product Initiative',
    statusTone: 'initiative',
    role: 'Product Engineer & AI UX Designer',
    description:
      'A luxury AI-driven AstroVedic web platform blending traditional spiritual insight with modern intelligent digital workflows and full Sinhala + English support.',
    highlights: [
      'Bilingual Sinhala + English interface preserving cultural authenticity with luxury aesthetics.',
      'Intelligent AI workflows transforming complex AstroVedic interpretations into clear guidance.',
      'Built on Next.js & TypeScript for high performance and expressive visual polish.',
    ],
    tags: ['AI Platform', 'AstroVedic', 'Next.js', 'TypeScript', 'Bilingual UI'],
    href: '#contact',
    ctaLabel: 'Explore Concept',
    external: false,
    iconName: 'sparkles',
    metric: 'Sinhala + English AI UX',
    accentFrom: '#b48a1e',
    accentTo: '#d4af37',
  },
];

export const AI_PILLARS = [
  {
    title: 'Agentic AI',
    badge: '01',
    description: 'Multi-step reasoning, autonomous tool execution, and context-aware product workflows.',
  },
  {
    title: 'MCP Workflows',
    badge: '02',
    description: 'Model Context Protocol integrations connecting tools, commerce data, and intelligent systems.',
  },
  {
    title: 'Generative UI',
    badge: '03',
    description: 'Dynamic interfaces that adapt layout, controls, and views to real-time user intent and data.',
  },
  {
    title: 'Conversational Commerce',
    badge: '04',
    description: 'Guided shopping journeys powered by intelligent discovery, comparison, and instant recommendations.',
  },
] as const;

export interface TechItem {
  name: string;
  devicon?: string;
  lucideIcon?: 'branch' | 'shield' | 'monitor';
}

export interface TechCategory {
  title: string;
  subtitle: string;
  items: TechItem[];
}

export const TECH_STACK: TechCategory[] = [
  {
    title: 'Frontend',
    subtitle: 'Web & UI Systems',
    items: [
      { name: 'Next.js', devicon: 'devicon-nextjs-plain' },
      { name: 'React', devicon: 'devicon-react-original colored' },
      { name: 'TypeScript', devicon: 'devicon-typescript-plain colored' },
      { name: 'JavaScript', devicon: 'devicon-javascript-plain colored' },
      { name: 'HTML5', devicon: 'devicon-html5-plain colored' },
      { name: 'CSS3', devicon: 'devicon-css3-plain colored' },
      { name: 'Tailwind CSS', devicon: 'devicon-tailwindcss-original colored' },
    ],
  },
  {
    title: 'Backend & Desktop',
    subtitle: 'APIs, .NET & Systems',
    items: [
      { name: 'C#', devicon: 'devicon-csharp-plain colored' },
      { name: '.NET 8 / WPF', devicon: 'devicon-dotnetcore-plain colored' },
      { name: 'Node.js', devicon: 'devicon-nodejs-plain colored' },
      { name: 'Express.js', devicon: 'devicon-express-original' },
      { name: 'PHP', devicon: 'devicon-php-plain colored' },
      { name: 'Java', devicon: 'devicon-java-plain colored' },
      { name: 'REST APIs', lucideIcon: 'branch' },
      { name: 'Win32 Interop', lucideIcon: 'monitor' },
    ],
  },
  {
    title: 'Mobile & Data',
    subtitle: 'Android & Storage',
    items: [
      { name: 'Kotlin', devicon: 'devicon-kotlin-plain colored' },
      { name: 'Android', devicon: 'devicon-android-plain colored' },
      { name: 'SQLite', devicon: 'devicon-sqlite-plain colored' },
      { name: 'MySQL', devicon: 'devicon-mysql-plain colored' },
      { name: 'MongoDB', devicon: 'devicon-mongodb-plain colored' },
      { name: 'Firebase', devicon: 'devicon-firebase-plain colored' },
      { name: 'Authentication', lucideIcon: 'shield' },
    ],
  },
  {
    title: 'Tools & Design',
    subtitle: 'Workflow & Craft',
    items: [
      { name: 'Git', devicon: 'devicon-git-plain colored' },
      { name: 'GitHub', devicon: 'devicon-github-original' },
      { name: 'VS Code', devicon: 'devicon-vscode-plain colored' },
      { name: 'Visual Studio', devicon: 'devicon-visualstudio-plain colored' },
      { name: 'Android Studio', devicon: 'devicon-androidstudio-plain colored' },
      { name: 'Postman', devicon: 'devicon-postman-plain colored' },
      { name: 'Figma', devicon: 'devicon-figma-plain colored' },
    ],
  },
];

export const JOURNEY_ITEMS = [
  {
    period: '2022 – 2026',
    title: 'Software Engineering Undergraduate',
    description:
      "Pursuing a Bachelor's degree in Software Engineering with a strong foundation in software architecture, databases, web systems, native desktop/mobile engineering, and real-world product delivery.",
  },
  {
    period: 'Current',
    title: 'Co-Founder of LexoraTech & Creator at LuckyLabs',
    description:
      'Building digital products including Lexora Store, Lexora Apps (34+ browser tools), and CLERVYN — a flagship native .NET 8 Windows storage intelligence and hardware telemetry suite.',
  },
  {
    period: '2026 Focus',
    title: 'Product Engineering, Native Systems & AI',
    description:
      'Deepening expertise across full-stack platforms, native .NET 8 / Kotlin engineering, agentic AI, generative UI, and luxury-grade product design through live initiatives.',
  },
  {
    period: 'Late 2028 Goal',
    title: 'MSc in Software Engineering',
    description:
      'Long-term commitment to pursue an MSc in Software Engineering and advance toward principal-level software architecture and AI product engineering.',
  },
] as const;

export const PROJECT_TYPES = [
  'Portfolio Discussion',
  'Full-Stack Web Project',
  'Native Windows / Desktop App',
  'E-Commerce Platform',
  'Mobile App Concept',
  'AI Product Experience',
  'Premium UI/UX Improvement',
] as const;

export const ENGINEERING_METRICS = [
  {
    value: 5,
    suffix: '+',
    label: 'Flagship Products',
    detail: 'Windows, Web, Mobile & AI',
  },
  {
    value: 34,
    suffix: '+',
    label: 'Live Browser Tools',
    detail: 'Lexora Apps Workspace',
  },
  {
    value: 14,
    suffix: '',
    label: 'Native WPF Modules',
    detail: 'CLERVYN Windows Suite',
  },
  {
    value: 55,
    suffix: '+',
    label: 'Safe Cache Targets',
    detail: 'Zero-Telemetry Engine',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'Who is Praveen Lakshan Perera and what does he specialize in?',
    answer:
      'Praveen Lakshan Perera (J. A. P. L. Perera) is a final-year Software Engineering undergraduate based in Sri Lanka, Co-Founder of LexoraTech, and creator at LuckyLabs. He specializes in full-stack web engineering (Next.js, React, TypeScript), native Windows desktop systems (.NET 8 WPF & Win32 interop), Android mobile apps (Kotlin & SQLite), and AI-driven product experiences.',
  },
  {
    question: 'What is CLERVYN by LuckyLabs?',
    answer:
      'CLERVYN is a flagship native Windows 10/11 storage intelligence, hardware telemetry, and optimization suite engineered by Praveen Lakshan Perera in .NET 8 WPF. It combines 14 desktop workspaces—including an interactive radial sunburst analyzer, 55+ safe cache sweepers, live CPU & NVMe S.M.A.R.T. temperatures, RAM Boost, SHA-256 duplicate verification, and a DoD 5220.22-M file shredder—running 100% offline with zero telemetry.',
  },
  {
    question: 'What digital products are built under LexoraTech?',
    answer:
      'LexoraTech powers live consumer and productivity platforms including Lexora Store (an island-wide Sri Lankan e-commerce store for desk, tech, and everyday essentials) and Lexora Apps (a privacy-first browser workspace with 34+ instant tools for media editing, file conversion, developer utilities, and career workflows).',
  },
  {
    question: 'Is Praveen available for software engineering collaborations or product builds?',
    answer:
      'Yes — Praveen is open to software engineering roles, full-stack web platforms, native Windows or Android apps, luxury UI/UX redesigns, and AI product collaborations. Reach out directly via praveenlakshan05@gmail.com or connect on LinkedIn.',
  },
] as const;
