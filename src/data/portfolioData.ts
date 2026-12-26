/**
 * ♛ MANI ♛ | PORTFOLIO — CORE VERIFIED DATA
 * Contains authentic personal details, skills, services, projects,
 * hobbies, gaming telemetry, and social media channels for Rizwan Haider.
 */

export type ThemeMode = 'gold' | 'dark' | 'light' | 'cyber' | 'rgb' | 'custom';
export type LightingEffect = 'wash' | 'grid' | 'rgb' | 'clean';
export type ProfileLightMode = 'gold' | 'rgb' | 'cyber' | 'glitch' | 'stealth';

export interface ThemeSettings {
  mode: ThemeMode;
  customAccent: string;
  customBg: string;
  glowIntensity: number; // 0.2 to 1.5
  lightingEffect: LightingEffect;
  animationsEnabled: boolean;
  profileLightMode: ProfileLightMode;
}

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  mode: 'gold',
  customAccent: '#D4AF37',
  customBg: '#060609',
  glowIntensity: 1,
  lightingEffect: 'wash',
  animationsEnabled: true,
  profileLightMode: 'gold',
};

export const BRANDING = {
  siteTitle: '♛ 𝑴𝑨𝑵𝑰 ♛ | 𝑷𝑶𝑹𝑻𝑭𝑶𝑳𝑰𝑶',
  shortLogo: '♛ 𝑴𝑨𝑵𝑰 ♛',
  footerSignature: '『 𝐏𝐎𝐖𝐄𝐑𝐄𝐃 𝐁𝐘 𝐌𝐀𝐍𝐈 ❤️ 』',
  profileImage:
    'https://i.postimg.cc/sXV8mXn2/file-00000000d0f4921183a7c7dd806d7a14.png',
  whatsappRaw: '923406817434',
  whatsappFormatted: '+92 340 6817434',
  whatsappDirectUrl:
    'https://wa.me/923406817434?text=Assalam-o-Alaikum%20Mani%20(Rizwan%20Haider)!%20I%20visited%20your%20portfolio%20website%20and%20would%20like%20to%20connect.',
};

export const PERSONAL_INFO = {
  fullName: 'RIZWAN HAIDER',
  alias: 'MANI',
  age: '17 Years',
  country: 'Pakistan',
  languages: 'Urdu and Punjabi',
  favouriteGame: 'PUBG MOBILE',
  roles: [
    'Full-Stack Website Developer',
    'Python & Node.js Backend Developer',
    'WhatsApp Bot Developer',
    'Frontend UI/UX Craftsman',
    'Mobile Repairing Specialist',
  ],
  bioLead:
    'I am Rizwan Haider — widely known online as MANI — a 17-year-old developer, automation builder, competitive gamer, and mobile hardware specialist from Pakistan.',
  bioDetail:
    'I specialize in building futuristic, high-contrast web experiences with clean HTML, CSS, and JavaScript, engineering reliable Python and Node.js backend systems, developing custom multi-device WhatsApp bots, and diagnosing & repairing smartphones down to the hardware level.',
};

export interface SkillItem {
  id: string;
  name: string;
  level: number;
  category: 'Frontend & Web' | 'Backend & Bots' | 'Hardware';
  glowColor: string;
  glowRgb: string;
  tag: string;
  summary: string;
}

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'web-dev',
    name: 'Website Development',
    level: 95,
    category: 'Frontend & Web',
    glowColor: '#D4AF37',
    glowRgb: '212, 175, 55',
    tag: 'FULL LIFECYCLE',
    summary:
      'End-to-end planning, responsive layout architecture, performance tuning, and modern deployment for personal and business websites.',
  },
  {
    id: 'html',
    name: 'HTML',
    level: 96,
    category: 'Frontend & Web',
    glowColor: '#FF6B35',
    glowRgb: '255, 107, 53',
    tag: 'SEMANTIC HTML5',
    summary:
      'Clean, accessible, SEO-structured HTML5 markup built for clarity, fast rendering, and cross-browser reliability.',
  },
  {
    id: 'css',
    name: 'CSS',
    level: 94,
    category: 'Frontend & Web',
    glowColor: '#38BDF8',
    glowRgb: '56, 189, 248',
    tag: 'CSS3 & GLASS UI',
    summary:
      'Advanced CSS3 animations, glassmorphism, custom theming variables, responsive CSS Grid/Flexbox, and neon lighting effects.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    level: 91,
    category: 'Frontend & Web',
    glowColor: '#FACC15',
    glowRgb: '250, 204, 21',
    tag: 'ES6+ INTERACTIVE',
    summary:
      'Dynamic DOM engineering, asynchronous logic, HTML5 Canvas particle systems, interactive state management, and smooth micro-interactions.',
  },
  {
    id: 'frontend-dev',
    name: 'Frontend Development',
    level: 93,
    category: 'Frontend & Web',
    glowColor: '#C084FC',
    glowRgb: '192, 132, 252',
    tag: 'UI / UX CRAFT',
    summary:
      'Mobile-first interfaces crafted for Android, iPhone, tablet, and desktop with crisp typography and tactile hover feedback.',
  },
  {
    id: 'python',
    name: 'Python',
    level: 89,
    category: 'Backend & Bots',
    glowColor: '#3B82F6',
    glowRgb: '59, 130, 246',
    tag: 'CORE SCRIPTING',
    summary:
      'Clean, modular Python programming for automation tools, CLI utilities, data processing, and rapid problem solving.',
  },
  {
    id: 'python-backend',
    name: 'Python Backend Development',
    level: 86,
    category: 'Backend & Bots',
    glowColor: '#10B981',
    glowRgb: '16, 185, 129',
    tag: 'API & SERVICES',
    summary:
      'Building structured backend endpoints, webhook processors, request validation, and automated server-side workflows in Python.',
  },
  {
    id: 'backend-dev',
    name: 'Backend Development',
    level: 88,
    category: 'Backend & Bots',
    glowColor: '#06B6D4',
    glowRgb: '6, 182, 212',
    tag: 'SERVER LOGIC',
    summary:
      'Designing dependable server logic, REST API integrations, authentication flows, and asynchronous task handling.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    level: 90,
    category: 'Backend & Bots',
    glowColor: '#22C55E',
    glowRgb: '34, 197, 94',
    tag: 'EVENT RUNTIME',
    summary:
      'High-speed non-blocking JavaScript backend services, real-time WebSocket/event listeners, and modular NPM tooling.',
  },
  {
    id: 'whatsapp-bot',
    name: 'WhatsApp Bot Development',
    level: 95,
    category: 'Backend & Bots',
    glowColor: '#25D366',
    glowRgb: '37, 211, 102',
    tag: 'AUTOMATION ENGINE',
    summary:
      'Custom multi-device WhatsApp bots featuring command routers, group management utilities, media tools, and automated replies.',
  },
  {
    id: 'mobile-repairing',
    name: 'Mobile Repairing',
    level: 92,
    category: 'Hardware',
    glowColor: '#F59E0B',
    glowRgb: '245, 158, 11',
    tag: 'HARDWARE & DIAGNOSTICS',
    summary:
      'Hands-on smartphone troubleshooting, screen & charging port replacement, board inspection, and software/firmware restoration.',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  accentHex: string;
  whatsappPrompt: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'srv-luxury-web',
    number: '01',
    title: 'Luxury Website Development',
    subtitle: 'Bespoke Portfolios & Brand Sites',
    description:
      'Custom-designed futuristic websites with metallic gold or cyber glassmorphism aesthetics, responsive across every mobile and desktop screen.',
    deliverables: [
      'Mobile-First Responsive UI',
      'Custom Theme & Glow Systems',
      'Fast, Clean HTML5/CSS3/JS Code',
    ],
    accentHex: '#D4AF37',
    whatsappPrompt:
      'Assalam-o-Alaikum Mani! I am interested in your Luxury Website Development service.',
  },
  {
    id: 'srv-wa-bots',
    number: '02',
    title: 'WhatsApp Bot Development',
    subtitle: 'Node.js Multi-Device Automation',
    description:
      'Reliable, custom-command WhatsApp bots engineered with Node.js for automated responses, group administration, media utilities, and custom workflows.',
    deliverables: [
      'Multi-Device Session Support',
      'Modular Command Architecture',
      'Admin & Group Control Commands',
    ],
    accentHex: '#25D366',
    whatsappPrompt:
      'Assalam-o-Alaikum Mani! I want to discuss a custom WhatsApp Bot Development project.',
  },
  {
    id: 'srv-backend',
    number: '03',
    title: 'Python & Node.js Backends',
    subtitle: 'APIs, Scripts & Automation',
    description:
      'Clean server-side APIs, webhook integrations, and custom automation scripts built in Python and Node.js to power modern web apps and bots.',
    deliverables: [
      'REST API Endpoints',
      'Task & Data Automation Scripts',
      'Third-Party Webhook Integration',
    ],
    accentHex: '#38BDF8',
    whatsappPrompt:
      'Assalam-o-Alaikum Mani! I need help with a Python / Node.js Backend project.',
  },
  {
    id: 'srv-frontend',
    number: '04',
    title: 'Interactive Frontend Engineering',
    subtitle: 'Animations & Modern UI Upgrades',
    description:
      'Transforming static pages into dynamic digital experiences with smooth animations, particle canvases, dark/light themes, and crisp layouts.',
    deliverables: [
      'Glassmorphism & Neon Styling',
      'Smooth Mobile Performance',
      'Interactive Forms & Modals',
    ],
    accentHex: '#C084FC',
    whatsappPrompt:
      'Assalam-o-Alaikum Mani! I would like to upgrade my website Frontend UI/UX.',
  },
  {
    id: 'srv-mobile-repair',
    number: '05',
    title: 'Mobile Diagnostics & Repairing',
    subtitle: 'Hardware & Software Servicing',
    description:
      'Practical smartphone fault diagnosis, component replacement guidance, charging/display servicing, and software troubleshooting.',
    deliverables: [
      'Hardware Fault Diagnostics',
      'Display, Battery & Port Servicing',
      'System & Software Recovery',
    ],
    accentHex: '#F59E0B',
    whatsappPrompt:
      'Assalam-o-Alaikum Mani! I need consultation regarding Mobile Diagnostics / Repairing.',
  },
  {
    id: 'srv-custom-tools',
    number: '06',
    title: 'Custom Web Utilities & Fixes',
    subtitle: 'Optimization & Bug Resolution',
    description:
      'Fixing broken layouts, optimizing mobile responsiveness, adding WhatsApp direct integration, and building custom interactive web tools.',
    deliverables: [
      'Mobile Layout & CSS Fixes',
      'Performance & Asset Cleanup',
      'Social & WhatsApp Integrations',
    ],
    accentHex: '#FB7185',
    whatsappPrompt:
      'Assalam-o-Alaikum Mani! I need custom web fixes / feature integration.',
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web UI' | 'WhatsApp Bot' | 'Backend' | 'Hardware Utility';
  badge: string;
  accent: string;
  summary: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  status: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-mani-gold',
    title: '♛ MANI ♛ Royal Gold Portfolio Engine',
    category: 'Web UI',
    badge: 'SIGNATURE UI',
    accent: '#D4AF37',
    summary:
      'Ultra-luxury personal portfolio engineered with 6 live theme modes, interactive particle constellations, RGB lighting rings, and responsive glassmorphism.',
    architecture:
      'Built on a CSS custom-property theme matrix paired with a requestAnimationFrame HTML5 Canvas particle engine and persistent localStorage state.',
    highlights: [
      '6 Real-Time Theme Modes + Custom Color Picker',
      'Multi-Mode Circular Neon & Glitch Profile Engine',
      '60fps Mobile-Optimized Canvas Particles',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API'],
    status: 'Live Showcase',
  },
  {
    id: 'proj-wa-bot',
    title: 'MANI-MD Multi-Device Bot Core',
    category: 'WhatsApp Bot',
    badge: 'NODE.JS BOT',
    accent: '#25D366',
    summary:
      'Modular Node.js WhatsApp automation system featuring prefix command routing, group moderation utilities, sticker/media helpers, and uptime telemetry.',
    architecture:
      'Event-driven Node.js architecture using asynchronous message queues, JSON configuration persistence, and isolated command plugins.',
    highlights: [
      'Fast Asynchronous Command Dispatcher',
      'Anti-Link & Group Admin Automation Tools',
      'Low-Memory Footprint for 24/7 Cloud Hosting',
    ],
    stack: ['Node.js', 'JavaScript', 'Event Streams', 'JSON'],
    status: 'Active Build',
  },
  {
    id: 'proj-py-api',
    title: 'PyPulse Automation & API Hub',
    category: 'Backend',
    badge: 'PYTHON BACKEND',
    accent: '#38BDF8',
    summary:
      'Lightweight Python backend service for handling webhook triggers, formatting automated notifications, and running scheduled utility scripts.',
    architecture:
      'Structured Python service layer with clean route handlers, input sanitization, structured logging, and modular environment configuration.',
    highlights: [
      'Clean REST Endpoint Routing & Validation',
      'Automated Task & Webhook Processing',
      'Structured Error Handling & Status Telemetry',
    ],
    stack: ['Python', 'REST APIs', 'JSON', 'Backend Logic'],
    status: 'Completed',
  },
  {
    id: 'proj-pubg-hub',
    title: 'Battleground Squad & Scrims HUD',
    category: 'Web UI',
    badge: 'GAMING UI',
    accent: '#F59E0B',
    summary:
      'Futuristic PUBG Mobile squad showcase and match point calculator interface featuring cyber-amber glass cards and instant mobile scoreboards.',
    architecture:
      'Client-side reactive JavaScript state calculator calculating placement + elimination points instantaneously with exportable match summaries.',
    highlights: [
      'Instant Placement + Elimination Point Engine',
      'PUBG-Inspired Tactical Amber Glass HUD',
      'Touch-First Layout for Mobile Gamers',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    status: 'Completed',
  },
  {
    id: 'proj-repair-desk',
    title: 'SmartFix Mobile Repair Logbook',
    category: 'Hardware Utility',
    badge: 'REPAIR WORKFLOW',
    accent: '#A855F7',
    summary:
      'Browser-based mobile repairing intake & diagnostic checklist utility designed to track device symptoms, tested components, and repair status.',
    architecture:
      'Offline-ready browser storage architecture with printable/shareable WhatsApp repair status updates for smartphone customers.',
    highlights: [
      '12-Point Hardware Diagnostic Checklist',
      'One-Tap WhatsApp Status Update Generator',
      'Instant Local Search by Device Model',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
    status: 'Utility Tool',
  },
  {
    id: 'proj-neon-social',
    title: 'CyberLink Social Command Hub',
    category: 'Web UI',
    badge: 'NEON INTERFACE',
    accent: '#00F0FF',
    summary:
      'High-conversion creator link & social command portal featuring platform-matched neon edge lighting, glitch micro-interactions, and direct chat triggers.',
    architecture:
      'Lightweight zero-bloat CSS3 keyframe and pointer-tracking radial spotlight cards engineered for instant load on mobile data.',
    highlights: [
      'Platform-Specific RGB & Neon Edge Shaders',
      'One-Click Clipboard & Deep-Link Routing',
      'Ultra-Fast Mobile Rendering',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    status: 'Completed',
  },
];

export interface HobbyItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: string;
  accent: string;
  highlights: string[];
}

export const HOBBIES_DATA: HobbyItem[] = [
  {
    id: 'hobby-web',
    title: 'Web Development',
    subtitle: 'Designing & Coding Futuristic Interfaces',
    description:
      'Experimenting late into the night with luxury UI concepts, CSS glassmorphism, neon shaders, Python/Node.js backend scripts, and WhatsApp bot automation.',
    metrics: 'Daily Creative Craft',
    accent: '#D4AF37',
    highlights: [
      'UI/UX Prototyping',
      'Full-Stack Scripting',
      'Bot Automation',
    ],
  },
  {
    id: 'hobby-gaming',
    title: 'Gaming',
    subtitle: 'Competitive PUBG MOBILE Action',
    description:
      'Dropping into intense PUBG MOBILE matches with friends, sharpening reflexes, mastering recoil control, and coordinating squad rotations in Urdu & Punjabi.',
    metrics: 'Favourite: PUBG MOBILE',
    accent: '#F59E0B',
    highlights: [
      'Tactical Squad Play',
      'Close-Range Reflexes',
      'Strategic Rotations',
    ],
  },
  {
    id: 'hobby-repair',
    title: 'Mobile Repairing',
    subtitle: 'Smartphone Hardware & Diagnostics',
    description:
      'Exploring smartphone internals, diagnosing charging and display faults, carefully servicing delicate mobile components, and reviving dead devices.',
    metrics: 'Precision Hands-On Skill',
    accent: '#00F0FF',
    highlights: [
      'Component Diagnostics',
      'Screen & Port Care',
      'Firmware Recovery',
    ],
  },
];

export interface SocialPlatform {
  id: string;
  name: string;
  handle: string;
  badge: string;
  description: string;
  url: string;
  neonHex: string;
  neonRgb: string;
  secondaryHex: string;
  ctaLabel: string;
}

export const SOCIAL_PLATFORMS: SocialPlatform[] = [
  {
    id: 'whatsapp-direct',
    name: 'WhatsApp Direct',
    handle: '+92 340 6817434',
    badge: 'DIRECT CHAT',
    description:
      'Start an instant one-on-one conversation with Rizwan Haider (MANI) on WhatsApp for projects, bots, or collaborations.',
    url: 'https://wa.me/923406817434?text=Assalam-o-Alaikum%20Mani!%20I%20visited%20your%20portfolio%20website.',
    neonHex: '#25D366',
    neonRgb: '37, 211, 102',
    secondaryHex: '#128C7E',
    ctaLabel: 'Open WhatsApp Chat',
  },
  {
    id: 'whatsapp-channel',
    name: 'WhatsApp Channel',
    handle: 'Official MANI Broadcast',
    badge: 'OFFICIAL CHANNEL',
    description:
      'Follow the official WhatsApp Channel for bot updates, web development drops, tech tips, and announcements.',
    url: 'https://whatsapp.com/channel/0029VbEyN6Q0bIdnRkcKMK3C',
    neonHex: '#00E676',
    neonRgb: '0, 230, 118',
    secondaryHex: '#00BFA5',
    ctaLabel: 'Join Channel',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@ohmyyes0786',
    badge: 'SHORT VIDEOS',
    description:
      'Watch gaming clips, creative edits, tech showcases, and behind-the-scenes content on TikTok.',
    url: 'https://www.tiktok.com/@ohmyyes0786',
    neonHex: '#00F2EA',
    neonRgb: '0, 242, 234',
    secondaryHex: '#FF0050',
    ctaLabel: 'Follow on TikTok',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@Storyyt3',
    badge: 'VIDEO CHANNEL',
    description:
      'Subscribe to the official YouTube channel for stories, videos, creative uploads, and community updates.',
    url: 'https://www.youtube.com/@Storyyt3',
    neonHex: '#FF0033',
    neonRgb: '255, 0, 51',
    secondaryHex: '#FF6B6B',
    ctaLabel: 'Subscribe on YouTube',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'Rizwan Haider • MANI',
    badge: 'SOCIAL PROFILE',
    description:
      'Connect on Facebook to stay updated with posts, community shares, and direct social updates.',
    url: 'https://www.facebook.com/share/1EcKotsMvo/',
    neonHex: '#1877F2',
    neonRgb: '24, 119, 242',
    secondaryHex: '#60A5FA',
    ctaLabel: 'Connect on Facebook',
  },
];
