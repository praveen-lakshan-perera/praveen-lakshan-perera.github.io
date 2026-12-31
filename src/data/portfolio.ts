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
  kicker: 'Software Engineer • Co-Founder Of LexoraTech • Founder Of Lucky Builds',
  heroCopy:
    'I Build Scalable Web Platforms, Native Windows & Android Applications, E-Commerce Ecosystems, And AI-Powered Experiences With A Founder-Level Product Mindset.',
  email: 'praveenlakshan05@gmail.com',
  linkedin: 'https://www.linkedin.com/in/praveen-lakshan-perera/',
  github: 'https://github.com/praveen-lakshan-perera',
  biolink: 'https://bio.link/praveenlakshan',
  siteUrl: 'https://praveen-lakshan-perera.github.io/',
  location: 'Sri Lanka',
  availability: 'Available For Product Work',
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
    subtitle: 'LexoraTech & Lucky Builds',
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
  { label: 'Role', value: 'Software Engineering Undergraduate, Co-Founder Of LexoraTech & Creator At Lucky Builds' },
  { label: 'Location', value: 'Sri Lanka' },
  { label: 'Focus', value: 'Web Development, Software Application Development, Mobile Application Development, AI Systems & Premium UI/UX' },
  { label: 'Next Milestone', value: 'Pursue MSc In Software Engineering By Late 2028' },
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
      'Building Resilient Web Platforms, Backend APIs, And High-Performance Native Windows Desktop Suites With .NET 8, WPF, And Win32 Interop.',
    accent: 'royal',
    iconName: 'layers',
  },
  {
    id: 'product',
    title: 'Product Thinking',
    description:
      'Designing Software Around Real User Workflows, Measurable Business Value, Clarity, And Sustainable Long-Term Growth.',
    accent: 'gold',
    iconName: 'compass',
  },
  {
    id: 'mobile',
    title: 'Mobile App Development',
    description:
      'Creating Native Android Experiences With Clean Architecture, Kotlin, SQLite Persistence, And Fluid Mobile Interactions.',
    accent: 'royal',
    iconName: 'smartphone',
  },
  {
    id: 'ai',
    title: 'AI & Agentic Systems',
    description:
      'Exploring Agentic Workflows, MCP Integrations, Generative UI, Conversational Commerce, And Context-Aware Product Assistants.',
    accent: 'gold',
    iconName: 'bot',
  },
  {
    id: 'uiux',
    title: 'Premium UI/UX Design',
    description:
      'Crafting Luxury-Tech Interfaces With Royal Blue, Gold, Soft Glassmorphism, Native Fluent Mica Themes, And Crisp Motion.',
    accent: 'royal',
    iconName: 'sparkles',
  },
  {
    id: 'founder',
    title: 'Founder Mindset',
    description:
      'Operating With Ownership, Speed Of Execution, And Product Craft Across LexoraTech And Lucky Builds Initiatives.',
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
    status: 'Release V1.0.0',
    statusTone: 'live',
    featured: true,
    role: 'Creator & Systems Architect · Lucky Builds',
    description:
      'Flagship Native Windows 10/11 Storage Intelligence, Hardware Telemetry, And Optimization Suite Engineered In .NET 8 WPF With Zero Bloat, 14 Integrated Desktop Workspaces, An Interactive Radial Sunburst Visualizer, 55+ Verified Cache Targets, And 100% Offline Privacy.',
    highlights: [
      'Real-Time CPU Thermal Zones (Win32 PDH) & Physical NVMe S.M.A.R.T. Health Telemetry (IOCTL Temperature, Wear %, TBW, Power-On Hours).',
      'Interactive DiskSunburstChart With Drill-Down, 3-Stage SHA-256 Duplicate Verification, DoD 5220.22-M File Shredder, WinSxS DISM Cleanup, And WSL2/Docker .vhdx Compaction.',
      '4-Tier PathSafetyGuard Protection, Recycle Bin Recovery By Default, Native Win32 System Tray Mini-Widget, Ctrl+K Command Palette, And Windows 11 DWM Mica Dark/Light Sync.',
    ],
    tags: [
      '.NET 8 WPF',
      'C#',
      'Win32 / IOCTL',
      'NVMe S.M.A.R.T.',
      '14 Modules',
      'Zero Telemetry',
    ],
    href: 'https://github.com/praveen-lakshan-perera',
    ctaLabel: 'Explore On GitHub',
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
      'A Curated Online Store Built For Desk, School, Office, Tech, Gift, And Everyday Essentials With Island-Wide Delivery Across Sri Lanka.',
    highlights: [
      'Streamlined Product Discovery, Category Curation, And Mobile-First Checkout Experience.',
      'Engineered For Fast Storefront Browsing And Island-Wide Sri Lankan Order Fulfillment.',
      'Designed With Consistent Brand Hierarchy And Conversion-Focused Product Pages.',
    ],
    tags: ['E-Commerce', 'Online Store', 'Secure Checkout', 'Tech Products', 'Sri Lanka'],
    href: 'https://www.lexoratech.store/',
    ctaLabel: 'Visit Lexora Store',
    external: true,
    iconName: 'store',
    metric: 'Island-Wide Commerce',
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
      'A Browser-Based Creator And Productivity Workspace Featuring 34+ Tools For Image Editing, Video, Audio, Developer Utilities, File Conversion, And Career Workflows.',
    highlights: [
      'Privacy-First Architecture Executing Core Utilities Directly In The Browser Without Server Uploads.',
      'Unified Multi-Category Suite Covering 34+ Creator, Developer, Media, And Career Utilities.',
      'Consistent High-Speed Interface Engineered For Zero-Friction Daily Productivity.',
    ],
    tags: ['34+ Tools', 'Creator Suite', 'Productivity', 'Browser-Based', 'Privacy-First'],
    href: 'https://apps.lexoratech.com/',
    ctaLabel: 'Visit Lexora Apps',
    external: true,
    iconName: 'toolbox',
    metric: '34+ Instant Web Tools',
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
      'A Modern Android Application Project Focused On Refined Mobile UX, Reliable Local Architecture, Kotlin Engineering, SQLite Integration, And Clean App Structure.',
    highlights: [
      'Modular Kotlin Codebase Structured Around Maintainability And Predictable State Flows.',
      'Local-First SQLite Persistence Layer For Offline Resilience And Crisp Interaction Speed.',
      'Refined Native Android UI Patterns Designed With Luxury Minimalism.',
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
      'A Luxury AI-Driven AstroVedic Web Platform Blending Traditional Spiritual Insight With Modern Intelligent Digital Workflows And Full Sinhala + English Support.',
    highlights: [
      'Bilingual Sinhala + English Interface Preserving Cultural Authenticity With Luxury Aesthetics.',
      'Intelligent AI Workflows Transforming Complex AstroVedic Interpretations Into Clear Guidance.',
      'Built On Next.js & TypeScript For High Performance And Expressive Visual Polish.',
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
    description: 'Multi-Step Reasoning, Autonomous Tool Execution, And Context-Aware Product Workflows.',
  },
  {
    title: 'MCP Workflows',
    badge: '02',
    description: 'Model Context Protocol Integrations Connecting Tools, Commerce Data, And Intelligent Systems.',
  },
  {
    title: 'Generative UI',
    badge: '03',
    description: 'Dynamic Interfaces That Adapt Layout, Controls, And Views To Real-Time User Intent And Data.',
  },
  {
    title: 'Conversational Commerce',
    badge: '04',
    description: 'Guided Shopping Journeys Powered By Intelligent Discovery, Comparison, And Instant Recommendations.',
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
      "Pursuing A Bachelor's Degree In Software Engineering With A Strong Foundation In Software Architecture, Databases, Web Systems, Native Desktop/Mobile Engineering, And Real-World Product Delivery.",
  },
  {
    period: 'Current',
    title: 'Co-Founder Of LexoraTech & Creator At Lucky Builds',
    description:
      'Building Digital Products Including Lexora Store, Lexora Apps (34+ Browser Tools), And CLERVYN — A Flagship Native .NET 8 Windows Storage Intelligence And Hardware Telemetry Suite.',
  },
  {
    period: '2026 Focus',
    title: 'Product Engineering, Native Systems & AI',
    description:
      'Deepening Expertise Across Full-Stack Platforms, Native .NET 8 / Kotlin Engineering, Agentic AI, Generative UI, And Luxury-Grade Product Design Through Live Initiatives.',
  },
  {
    period: 'Late 2028 Goal',
    title: 'MSc In Software Engineering',
    description:
      'Long-Term Commitment To Pursue An MSc In Software Engineering And Advance Toward Principal-Level Software Architecture And AI Product Engineering.',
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
    question: 'Who Is Praveen Lakshan Perera And What Does He Specialize In?',
    answer:
      'Praveen Lakshan Perera (J. A. P. L. Perera) Is A Final-Year Software Engineering Undergraduate Based In Sri Lanka, Co-Founder Of LexoraTech, And Creator At Lucky Builds. He Specializes In Full-Stack Web Engineering (Next.js, React, TypeScript), Native Windows Desktop Systems (.NET 8 WPF & Win32 Interop), Android Mobile Apps (Kotlin & SQLite), And AI-Driven Product Experiences.',
  },
  {
    question: 'What Is CLERVYN By Lucky Builds?',
    answer:
      'CLERVYN Is A Flagship Native Windows 10/11 Storage Intelligence, Hardware Telemetry, And Optimization Suite Engineered By Praveen Lakshan Perera In .NET 8 WPF. It Combines 14 Desktop Workspaces — Including An Interactive Radial Sunburst Analyzer, 55+ Safe Cache Sweepers, Live CPU & NVMe S.M.A.R.T. Temperatures, RAM Boost, SHA-256 Duplicate Verification, And A DoD 5220.22-M File Shredder — Running 100% Offline With Zero Telemetry.',
  },
  {
    question: 'What Digital Products Are Built Under LexoraTech?',
    answer:
      'LexoraTech Powers Live Consumer And Productivity Platforms Including Lexora Store (An Island-Wide Sri Lankan E-Commerce Store For Desk, Tech, And Everyday Essentials) And Lexora Apps (A Privacy-First Browser Workspace With 34+ Instant Tools For Media Editing, File Conversion, Developer Utilities, And Career Workflows).',
  },
  {
    question: 'Is Praveen Available For Software Engineering Collaborations Or Product Builds?',
    answer:
      'Yes — Praveen Is Open To Software Engineering Roles, Full-Stack Web Platforms, Native Windows Or Android Apps, Luxury UI/UX Redesigns, And AI Product Collaborations. Reach Out Directly Via praveenlakshan05@gmail.com Or Connect On LinkedIn.',
  },
] as const;
