import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Gamepad2,
  Globe,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Moon,
  Palette,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Terminal,
  User,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import {
  BRANDING,
  DEFAULT_THEME_SETTINGS,
  HOBBIES_DATA,
  PERSONAL_INFO,
  ProfileLightMode,
  ProjectItem,
  PROJECTS_DATA,
  SERVICES_DATA,
  SKILLS_DATA,
  SOCIAL_PLATFORMS,
  ThemeSettings,
} from './data/portfolioData';
import {
  CrownEmblem,
  FacebookIcon,
  TacticalReticleIcon,
  TikTokIcon,
  WhatsAppChannelIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from './components/BrandIcons';
import { ParticleCanvas } from './components/ParticleCanvas';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { ThemeStudio } from './components/ThemeStudio';

const STORAGE_KEY = 'mani_royal_portfolio_theme_v1';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'hobbies', label: 'Hobbies' },
  { id: 'gaming', label: 'Gaming' },
  { id: 'socials', label: 'Socials' },
  { id: 'contact', label: 'Contact' },
];

/** Utility: Parse HEX color into RGB channels */
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    return {
      r: parseInt(clean[0] + clean[0], 16) || 212,
      g: parseInt(clean[1] + clean[1], 16) || 175,
      b: parseInt(clean[2] + clean[2], 16) || 55,
    };
  }
  const intVal = parseInt(clean, 16);
  if (Number.isNaN(intVal) || clean.length !== 6) {
    return { r: 212, g: 175, b: 55 };
  }
  return {
    r: (intVal >> 16) & 255,
    g: (intVal >> 8) & 255,
    b: intVal & 255,
  };
}

/** Utility: Lighten or darken an RGB color */
function shiftRgb(
  rgb: { r: number; g: number; b: number },
  amount: number
): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return `rgb(${clamp(rgb.r + amount)}, ${clamp(rgb.g + amount)}, ${clamp(
    rgb.b + amount
  )})`;
}

/** Utility: HSL to RGB for smooth RGB Mode cycling */
function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b + m) * 255),
  ];
}

/** Mouse spotlight coordinate handler for luxury glass cards */
function handleCardSpotlight(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  e.currentTarget.style.setProperty('--spot-x', `${x}px`);
  e.currentTarget.style.setProperty('--spot-y', `${y}px`);
}

export default function App() {
  // 1. Persistent Theme State (localStorage)
  const [theme, setTheme] = useState<ThemeSettings>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ThemeSettings>;
        return { ...DEFAULT_THEME_SETTINGS, ...parsed };
      }
    } catch {
      // Fallback safely if localStorage is restricted
    }
    return DEFAULT_THEME_SETTINGS;
  });

  const [preloaderDone, setPreloaderDone] = useState(false);
  const [themeStudioOpen, setThemeStudioOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Live Digital Clock State (Toggleable PKT UTC+5 / Local)
  const [usePktTime, setUsePktTime] = useState(true);
  const [clockText, setClockText] = useState('');

  // Hero Role Typewriter State
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState(PERSONAL_INFO.roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  // Profile Image Fallback State
  const [profileImgError, setProfileImgError] = useState(false);

  // Skills Category Filter & Animated Visibility
  const [skillCategory, setSkillCategory] = useState<
    'All' | 'Frontend & Web' | 'Backend & Bots' | 'Hardware'
  >('All');
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [selectedSkillId, setSelectedSkillId] = useState<string>(
    SKILLS_DATA[0].id
  );
  const skillsSectionRef = useRef<HTMLElement | null>(null);

  // Projects Filter & Modal Inspector
  const [projectFilter, setProjectFilter] = useState<
    'All' | 'Web UI' | 'WhatsApp Bot' | 'Backend' | 'Hardware Utility'
  >('All');
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(
    null
  );

  // PUBG Gaming Profile Interactive Tabs
  const [gamingTab, setGamingTab] = useState<'combat' | 'squad' | 'setup'>(
    'combat'
  );

  // Clipboard Toast Feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedWa, setCopiedWa] = useState(false);

  // Contact Form State & Honest Backend / Direct Dispatch Handling
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    topic: 'Website Development',
    message: '',
  });
  const [contactErrors, setContactErrors] = useState<Record<string, string>>(
    {}
  );
  const [customWebhookUrl, setCustomWebhookUrl] = useState('');
  const [showBackendConfig, setShowBackendConfig] = useState(false);
  const [contactStatus, setContactStatus] = useState<{
    type: 'idle' | 'ready' | 'sending' | 'sent' | 'error';
    note: string;
  }>({ type: 'idle', note: '' });

  const triggerToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  // Update & Persist Theme Settings
  const updateTheme = useCallback((patch: Partial<ThemeSettings>) => {
    setTheme((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  const resetTheme = useCallback(() => {
    setTheme(DEFAULT_THEME_SETTINGS);
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(DEFAULT_THEME_SETTINGS)
      );
    } catch {
      // Ignore storage errors
    }
    triggerToast('Restored Royal Gold Default Theme');
  }, [triggerToast]);

  const saveThemeExplicit = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(theme));
      triggerToast('Theme Preferences Saved Locally');
    } catch {
      triggerToast('Unable to access browser storage');
    }
  }, [theme, triggerToast]);

  // Apply Theme CSS Variables to Document Root
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme.mode);
    root.setAttribute(
      'data-animations',
      theme.animationsEnabled ? 'on' : 'off'
    );
    root.style.setProperty('--glow-intensity', String(theme.glowIntensity));

    if (theme.mode === 'custom') {
      const acc = hexToRgb(theme.customAccent);
      const bg = hexToRgb(theme.customBg);
      const luminance = (0.299 * bg.r + 0.587 * bg.g + 0.114 * bg.b) / 255;
      const isLightBg = luminance > 0.55;

      root.style.setProperty('--accent', theme.customAccent);
      root.style.setProperty('--accent-rgb', `${acc.r}, ${acc.g}, ${acc.b}`);
      root.style.setProperty('--accent-bright', shiftRgb(acc, 55));
      root.style.setProperty('--accent-deep', shiftRgb(acc, -55));
      root.style.setProperty('--accent-secondary', shiftRgb(acc, 28));
      root.style.setProperty(
        '--accent-sec-rgb',
        `${acc.r}, ${acc.g}, ${acc.b}`
      );
      root.style.setProperty('--bg-primary', theme.customBg);
      root.style.setProperty('--bg-secondary', shiftRgb(bg, isLightBg ? -12 : 10));
      root.style.setProperty(
        '--bg-panel',
        `rgba(${bg.r}, ${bg.g}, ${bg.b}, 0.78)`
      );
      root.style.setProperty(
        '--bg-panel-strong',
        `rgba(${bg.r}, ${bg.g}, ${bg.b}, 0.95)`
      );
      root.style.setProperty(
        '--bg-elevated',
        isLightBg
          ? 'rgba(0, 0, 0, 0.04)'
          : 'rgba(255, 255, 255, 0.04)'
      );
      root.style.setProperty(
        '--ink-primary',
        isLightBg ? '#16130C' : '#F8FAFC'
      );
      root.style.setProperty(
        '--ink-secondary',
        isLightBg ? '#473E2D' : '#CBD5E1'
      );
      root.style.setProperty('--ink-muted', isLightBg ? '#73654B' : '#7E8CA1');
      root.style.setProperty(
        '--border-subtle',
        `rgba(${acc.r}, ${acc.g}, ${acc.b}, 0.22)`
      );
      root.style.setProperty(
        '--border-strong',
        `rgba(${acc.r}, ${acc.g}, ${acc.b}, 0.52)`
      );
    } else if (theme.mode !== 'rgb') {
      // Clear inline custom overrides so stylesheet theme rules take full control
      const customProps = [
        '--accent',
        '--accent-rgb',
        '--accent-bright',
        '--accent-deep',
        '--accent-secondary',
        '--accent-sec-rgb',
        '--bg-primary',
        '--bg-secondary',
        '--bg-panel',
        '--bg-panel-strong',
        '--bg-elevated',
        '--ink-primary',
        '--ink-secondary',
        '--ink-muted',
        '--border-subtle',
        '--border-strong',
      ];
      customProps.forEach((p) => root.style.removeProperty(p));
    }
  }, [theme]);

  // Dynamic RGB Mode Continuous Spectrum Engine
  useEffect(() => {
    if (theme.mode !== 'rgb') return;
    const root = document.documentElement;
    // Clear custom bg overrides if switching directly from custom -> rgb
    [
      '--bg-primary',
      '--bg-secondary',
      '--bg-panel',
      '--bg-panel-strong',
      '--bg-elevated',
      '--ink-primary',
      '--ink-secondary',
      '--ink-muted',
    ].forEach((p) => root.style.removeProperty(p));

    if (!theme.animationsEnabled) {
      root.style.setProperty('--accent', '#00F5D4');
      root.style.setProperty('--accent-bright', '#9BF6FF');
      root.style.setProperty('--accent-deep', '#7209B7');
      root.style.setProperty('--accent-secondary', '#FF2A85');
      root.style.setProperty('--accent-rgb', '0, 245, 212');
      root.style.setProperty('--accent-sec-rgb', '255, 42, 133');
      return;
    }

    let hue = 0;
    const timer = window.setInterval(() => {
      hue = (hue + 3) % 360;
      const [r, g, b] = hslToRgb(hue, 0.95, 0.58);
      const [r2, g2, b2] = hslToRgb((hue + 110) % 360, 0.95, 0.6);
      const [rb, gb, bb] = hslToRgb(hue, 1, 0.78);
      root.style.setProperty('--accent', `rgb(${r}, ${g}, ${b})`);
      root.style.setProperty('--accent-bright', `rgb(${rb}, ${gb}, ${bb})`);
      root.style.setProperty('--accent-deep', `rgb(${r2}, ${g2}, ${b2})`);
      root.style.setProperty('--accent-secondary', `rgb(${r2}, ${g2}, ${b2})`);
      root.style.setProperty('--accent-rgb', `${r}, ${g}, ${b}`);
      root.style.setProperty('--accent-sec-rgb', `${r2}, ${g2}, ${b2}`);
    }, 65);

    return () => window.clearInterval(timer);
  }, [theme.mode, theme.animationsEnabled]);

  // Live Digital Clock (Updates every second)
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
          timeZone: usePktTime ? 'Asia/Karachi' : undefined,
        }).format(now);
        setClockText(formatted);
      } catch {
        setClockText(now.toLocaleTimeString());
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, [usePktTime]);

  // Hero Role Typewriter Effect
  useEffect(() => {
    if (!theme.animationsEnabled) {
      setTypedRole(PERSONAL_INFO.roles[0]);
      return;
    }

    const fullRole = PERSONAL_INFO.roles[roleIndex];
    const delay = isDeleting ? 35 : 68;

    const timeout = window.setTimeout(() => {
      if (!isDeleting && typedRole.length < fullRole.length) {
        setTypedRole(fullRole.slice(0, typedRole.length + 1));
      } else if (!isDeleting && typedRole.length === fullRole.length) {
        window.setTimeout(() => setIsDeleting(true), 1450);
      } else if (isDeleting && typedRole.length > 0) {
        setTypedRole(fullRole.slice(0, typedRole.length - 1));
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [typedRole, isDeleting, roleIndex, theme.animationsEnabled]);

  // Scroll Progress, Back-to-Top, Scroll-Spy & Reveal Observer
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(pct);
      setShowBackToTop(scrollTop > 420);

      // Determine active section
      const checkOffset = scrollTop + 160;
      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= checkOffset) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll Reveal Observer & Skill Progress Trigger
  useEffect(() => {
    if (!theme.animationsEnabled) {
      setSkillsVisible(true);
      document.querySelectorAll('.reveal-item').forEach((el) => {
        el.classList.add('is-visible');
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.reveal-item').forEach((el) => {
      revealObserver.observe(el);
    });

    const skillsObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSkillsVisible(true);
        }
      },
      { threshold: 0.18 }
    );

    if (skillsSectionRef.current) {
      skillsObserver.observe(skillsSectionRef.current);
    }

    return () => {
      revealObserver.disconnect();
      skillsObserver.disconnect();
    };
  }, [theme.animationsEnabled, skillCategory, projectFilter, preloaderDone]);

  // Copy WhatsApp Number Helper
  const handleCopyWhatsApp = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(BRANDING.whatsappRaw);
      setCopiedWa(true);
      triggerToast(`Copied WhatsApp Number: ${BRANDING.whatsappRaw}`);
      window.setTimeout(() => setCopiedWa(false), 2400);
    } catch {
      // Fallback textarea copy for older mobile WebViews
      const temp = document.createElement('textarea');
      temp.value = BRANDING.whatsappRaw;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopiedWa(true);
      triggerToast(`Copied WhatsApp Number: ${BRANDING.whatsappRaw}`);
      window.setTimeout(() => setCopiedWa(false), 2400);
    }
  }, [triggerToast]);

  // Filtered Skills & Projects
  const filteredSkills = useMemo(() => {
    if (skillCategory === 'All') return SKILLS_DATA;
    return SKILLS_DATA.filter((s) => s.category === skillCategory);
  }, [skillCategory]);

  const activeSkillDetail = useMemo(
    () =>
      SKILLS_DATA.find((s) => s.id === selectedSkillId) || SKILLS_DATA[0],
    [selectedSkillId]
  );

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  // Validate Contact Form
  const validateContact = () => {
    const errs: Record<string, string> = {};
    if (contactForm.name.trim().length < 2) {
      errs.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(contactForm.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (contactForm.message.trim().length < 10) {
      errs.message = 'Please write at least 10 characters about your inquiry.';
    }
    setContactErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const buildFormattedInquiry = () =>
    [
      `♛ MANI PORTFOLIO INQUIRY ♛`,
      `Name: ${contactForm.name.trim()}`,
      `Email: ${contactForm.email.trim()}`,
      `Topic: ${contactForm.topic}`,
      `Message: ${contactForm.message.trim()}`,
    ].join('\n');

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateContact()) return;

    const cleanEndpoint = customWebhookUrl.trim();
    if (cleanEndpoint) {
      if (!/^https?:\/\//i.test(cleanEndpoint)) {
        setContactStatus({
          type: 'error',
          note: 'Configured backend endpoint must start with https:// or http://.',
        });
        return;
      }
      setContactStatus({
        type: 'sending',
        note: 'Submitting inquiry to configured backend endpoint...',
      });
      try {
        const res = await fetch(cleanEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: contactForm.name.trim(),
            email: contactForm.email.trim(),
            topic: contactForm.topic,
            message: contactForm.message.trim(),
            source: 'MANI Portfolio',
          }),
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        setContactStatus({
          type: 'sent',
          note: 'Inquiry successfully delivered to the configured backend endpoint!',
        });
        setContactForm({
          name: '',
          email: '',
          topic: 'Website Development',
          message: '',
        });
      } catch (err) {
        setContactStatus({
          type: 'error',
          note: `Backend request failed (${
            err instanceof Error ? err.message : 'Network error'
          }). You can send your validated message directly via WhatsApp below.`,
        });
      }
      return;
    }

    // No backend URL configured: explain honestly & unlock one-click WhatsApp / Copy dispatch
    setContactStatus({
      type: 'ready',
      note: 'Form validated! Because this standalone portfolio runs client-side without a pre-configured mail server, please send your formatted message directly to Mani on WhatsApp below, copy it, or configure a custom webhook endpoint.',
    });
  };

  const handleSendViaWhatsApp = () => {
    if (!validateContact()) return;
    const encoded = encodeURIComponent(buildFormattedInquiry());
    window.open(
      `https://wa.me/${BRANDING.whatsappRaw}?text=${encoded}`,
      '_blank',
      'noopener,noreferrer'
    );
    triggerToast('Opening WhatsApp Direct Chat...');
  };

  const handleCopyInquiry = async () => {
    if (!validateContact()) return;
    try {
      await navigator.clipboard.writeText(buildFormattedInquiry());
      triggerToast('Formatted inquiry copied to clipboard!');
    } catch {
      triggerToast('Unable to access clipboard.');
    }
  };

  const renderSocialIcon = (id: string) => {
    switch (id) {
      case 'whatsapp-direct':
        return <WhatsAppIcon className="w-6 h-6" />;
      case 'whatsapp-channel':
        return <WhatsAppChannelIcon className="w-6 h-6" />;
      case 'tiktok':
        return <TikTokIcon className="w-6 h-6" />;
      case 'youtube':
        return <YouTubeIcon className="w-6 h-6" />;
      case 'facebook':
        return <FacebookIcon className="w-6 h-6" />;
      default:
        return <Globe className="w-6 h-6" />;
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-[var(--accent)] selection:text-black">
      {/* 1. CINEMATIC PRELOADER */}
      {!preloaderDone && (
        <Preloader
          animationsEnabled={theme.animationsEnabled}
          onComplete={() => setPreloaderDone(true)}
        />
      )}

      {/* CUSTOM CURSOR (Fine-pointer desktops when animations are on) */}
      <CustomCursor enabled={theme.animationsEnabled} />

      {/* INTERACTIVE GOLDEN / THEME PARTICLE CONSTELLATION */}
      <ParticleCanvas settings={theme} />

      {/* SCENE GRAIN & LIGHTING OVERLAYS */}
      <div className="grain-overlay" aria-hidden="true" />
      {theme.lightingEffect === 'wash' && (
        <div className="lighting-wash" aria-hidden="true" />
      )}
      {theme.lightingEffect === 'grid' && (
        <>
          <div className="lighting-wash" aria-hidden="true" />
          <div className="lighting-grid" aria-hidden="true" />
        </>
      )}
      {theme.lightingEffect === 'rgb' && (
        <div className="lighting-rgb-aura" aria-hidden="true" />
      )}

      {/* TOP SCROLL PROGRESS LINE */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[75] h-[2.5px] pointer-events-none"
        style={{ background: 'rgba(var(--accent-rgb), 0.12)' }}
      >
        <div
          className="h-full transition-[width] duration-100"
          style={{
            width: `${scrollProgress}%`,
            background:
              'linear-gradient(90deg, var(--accent-deep), var(--accent), var(--accent-bright))',
            boxShadow: '0 0 12px rgba(var(--accent-rgb), 0.9)',
          }}
        />
      </div>

      {/* =====================================================================
          2. NAVIGATION BAR
         ===================================================================== */}
      <header className="fixed top-0 left-0 right-0 z-[70] px-3 sm:px-6 pt-3">
        <nav
          aria-label="Primary Navigation"
          className="max-w-7xl mx-auto rounded-2xl px-4 sm:px-6 py-3 luxury-glass flex items-center justify-between gap-3"
        >
          {/* Golden Lighting Brand Crest */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group shrink-0"
            aria-label="Mani Portfolio Home"
          >
            <span
              className="w-10 h-10 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105"
              style={{
                borderColor: 'var(--border-strong)',
                background: 'rgba(var(--accent-rgb), 0.12)',
                boxShadow:
                  '0 0 calc(20px * var(--glow-intensity)) rgba(var(--accent-rgb), 0.32)',
              }}
            >
              <CrownEmblem className="w-5 h-5 text-[var(--accent-bright)] crown-halo" />
            </span>
            <div className="leading-tight">
              <span className="block font-display-luxury font-bold text-sm sm:text-base tracking-wider text-metallic-accent">
                ♛ 𝑴𝑨𝑵𝑰 ♛
              </span>
              <span className="block font-mono-tech text-[9.5px] tracking-[0.26em] text-[var(--ink-muted)]">
                𝑷𝑶𝑹𝑻𝑭𝑶𝑳𝑰𝑶
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all"
                  style={{
                    background: active
                      ? 'rgba(var(--accent-rgb), 0.16)'
                      : 'transparent',
                    color: active
                      ? 'var(--accent-bright)'
                      : 'var(--ink-secondary)',
                    border: active
                      ? '1px solid var(--border-strong)'
                      : '1px solid transparent',
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Controls: Live Digital Clock, Dark/Light Toggle, Animation Switch & Theme Studio */}
          <div className="flex items-center gap-2">
            {/* Live Digital Clock Pill */}
            <button
              type="button"
              onClick={() => setUsePktTime((prev) => !prev)}
              title="Click to switch between Pakistan Time (PKT) and Local Time"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono-tech text-[11px] transition-colors hover:border-[var(--accent)]"
              style={{
                borderColor: 'var(--border-subtle)',
                background: 'var(--bg-elevated)',
                color: 'var(--ink-secondary)',
              }}
            >
              <Clock className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>{clockText || '--:--:--'}</span>
              <span className="text-[9.5px] px-1.5 py-0.5 rounded bg-[rgba(var(--accent-rgb),0.16)] text-[var(--accent)]">
                {usePktTime ? 'PKT' : 'LOCAL'}
              </span>
            </button>

            {/* Quick Dark / Light / Gold Mode Toggle */}
            <button
              type="button"
              onClick={() =>
                updateTheme({
                  mode: theme.mode === 'light' ? 'gold' : 'light',
                })
              }
              aria-label={
                theme.mode === 'light'
                  ? 'Switch to Gold Premium Dark Mode'
                  : 'Switch to Light Mode'
              }
              title={
                theme.mode === 'light'
                  ? 'Switch to Gold Premium Mode'
                  : 'Switch to Light Mode'
              }
              className="w-9 h-9 rounded-xl flex items-center justify-center border transition-colors hover:border-[var(--accent)]"
              style={{
                borderColor: 'var(--border-subtle)',
                background: 'var(--bg-elevated)',
                color: 'var(--accent)',
              }}
            >
              {theme.mode === 'light' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>

            {/* Quick Animation Toggle */}
            <button
              type="button"
              onClick={() => {
                const next = !theme.animationsEnabled;
                updateTheme({ animationsEnabled: next });
                triggerToast(
                  next ? 'Animations Enabled' : 'Animations Disabled'
                );
              }}
              aria-label={
                theme.animationsEnabled
                  ? 'Disable animations'
                  : 'Enable animations'
              }
              title={
                theme.animationsEnabled
                  ? 'Animations ON (Click to pause)'
                  : 'Animations OFF (Click to enable)'
              }
              className="hidden sm:flex w-9 h-9 rounded-xl items-center justify-center border transition-colors hover:border-[var(--accent)]"
              style={{
                borderColor: theme.animationsEnabled
                  ? 'var(--border-strong)'
                  : 'var(--border-subtle)',
                background: theme.animationsEnabled
                  ? 'rgba(var(--accent-rgb), 0.13)'
                  : 'var(--bg-elevated)',
                color: theme.animationsEnabled
                  ? 'var(--accent)'
                  : 'var(--ink-muted)',
              }}
            >
              <Zap className="w-4 h-4" />
            </button>

            {/* Open Full Theme Customization Studio */}
            <button
              type="button"
              onClick={() => setThemeStudioOpen(true)}
              className="btn-luxury-outline inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl font-mono-tech text-xs font-medium"
            >
              <Palette className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span className="hidden sm:inline">Theme</span>
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle Mobile Navigation Menu"
              className="xl:hidden w-9 h-9 rounded-xl flex items-center justify-center border transition-colors hover:border-[var(--accent)]"
              style={{
                borderColor: 'var(--border-strong)',
                background: 'rgba(var(--accent-rgb), 0.1)',
              }}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4 text-[var(--accent)]" />
              ) : (
                <Menu className="w-4 h-4 text-[var(--accent)]" />
              )}
            </button>
          </div>
        </nav>

        {/* Responsive Mobile Hamburger Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden max-w-7xl mx-auto mt-2 rounded-2xl p-4 luxury-glass space-y-4">
            {/* Mobile Live Clock & Quick Controls */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setUsePktTime((prev) => !prev)}
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-secondary)]"
              >
                <Clock className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>{clockText}</span>
                <span className="text-[10px] text-[var(--accent)]">
                  ({usePktTime ? 'PKT' : 'LOCAL'})
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  updateTheme({ animationsEnabled: !theme.animationsEnabled })
                }
                className="px-2.5 py-1 rounded-lg font-mono-tech text-[11px] border"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                Motion: {theme.animationsEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {NAV_LINKS.map((item) => {
                const active = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3.5 py-2.5 rounded-xl text-xs font-medium border transition-all flex items-center justify-between"
                    style={{
                      background: active
                        ? 'rgba(var(--accent-rgb), 0.16)'
                        : 'var(--bg-elevated)',
                      borderColor: active
                        ? 'var(--accent)'
                        : 'var(--border-subtle)',
                      color: active
                        ? 'var(--accent-bright)'
                        : 'var(--ink-primary)',
                    }}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <a
                href={BRANDING.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-luxury-primary flex-1 py-2.5 px-4 rounded-xl text-xs font-mono-tech uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" /> Direct WhatsApp Chat
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setThemeStudioOpen(true);
                }}
                className="btn-luxury-outline py-2.5 px-4 rounded-xl text-xs font-mono-tech uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Palette className="w-4 h-4 text-[var(--accent)]" /> Customize
                Theme
              </button>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          MAIN PORTFOLIO CONTENT
         ===================================================================== */}
      <main className="relative z-10 pt-28 sm:pt-32">
        {/* ===================================================================
            3. HERO & PROFILE SECTION
           =================================================================== */}
        <section
          id="home"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-20 lg:py-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Royal Introduction & CTAs */}
            <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
              {/* Eyebrow Status Pill */}
              <div
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border mb-6 font-mono-tech text-[11px] tracking-[0.22em] uppercase"
                style={{
                  borderColor: 'var(--border-strong)',
                  background: 'rgba(var(--accent-rgb), 0.08)',
                  color: 'var(--accent-bright)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{
                    backgroundColor: '#25D366',
                    boxShadow: '0 0 10px #25D366',
                  }}
                />
                <span>PAKISTAN • OFFICIAL PORTFOLIO</span>
              </div>

              {/* Brand Title & Glitch Display Name */}
              <p className="font-display-luxury text-sm sm:text-base tracking-[0.25em] text-[var(--accent)] mb-2">
                {BRANDING.siteTitle}
              </p>

              <h1 className="font-heading-cyber text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.08] mb-4">
                <span className="block text-[var(--ink-primary)]">
                  I AM{' '}
                  <span
                    className="text-metallic-accent cyber-glitch"
                    data-text={PERSONAL_INFO.fullName}
                  >
                    {PERSONAL_INFO.fullName}
                  </span>
                </span>
              </h1>

              {/* Dynamic Typewriter Role Bar */}
              <div className="h-9 sm:h-10 flex items-center justify-center lg:justify-start gap-2 font-mono-tech text-sm sm:text-base text-[var(--ink-secondary)] mb-5">
                <Terminal className="w-4 h-4 text-[var(--accent)] shrink-0" />
                <span className="font-medium text-[var(--accent-bright)]">
                  {typedRole}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-5 animate-pulse"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </div>

              {/* Concise Luxury Introduction */}
              <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-[var(--ink-secondary)] max-w-2xl mx-auto lg:mx-0 mb-8">
                {PERSONAL_INFO.bioLead} Crafting high-performance websites,
                Python &amp; Node.js backend systems, automated WhatsApp bots,
                and precision mobile hardware solutions.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-9">
                <a
                  href={BRANDING.whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury-primary px-6 py-3.5 rounded-xl text-xs sm:text-sm font-mono-tech uppercase tracking-wider inline-flex items-center gap-2.5"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="#projects"
                  className="btn-luxury-outline px-6 py-3.5 rounded-xl text-xs sm:text-sm font-mono-tech uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <span>Explore Portfolio</span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyWhatsApp}
                  className="btn-luxury-outline px-4 py-3.5 rounded-xl text-xs font-mono-tech inline-flex items-center gap-2"
                  title="Copy WhatsApp Number"
                >
                  {copiedWa ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[var(--accent)]" />
                      <span>{BRANDING.whatsappFormatted}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Hero Telemetry Strip */}
              <div className="grid grid-cols-3 gap-3 max-w-xl mx-auto lg:mx-0">
                <div className="luxury-glass rounded-2xl p-3.5 text-center lg:text-left">
                  <div className="font-heading-cyber text-xl sm:text-2xl font-bold text-metallic-accent">
                    11
                  </div>
                  <div className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Core Tech Skills
                  </div>
                </div>
                <div className="luxury-glass rounded-2xl p-3.5 text-center lg:text-left">
                  <div className="font-heading-cyber text-xl sm:text-2xl font-bold text-metallic-accent">
                    17 YRS
                  </div>
                  <div className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Builder • Pakistan
                  </div>
                </div>
                <div className="luxury-glass rounded-2xl p-3.5 text-center lg:text-left">
                  <div className="font-heading-cyber text-xl sm:text-2xl font-bold text-metallic-accent">
                    6 MODES
                  </div>
                  <div className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Live Luxury UI
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Circular Profile Frame with Multi-Mode Lighting, RGB & Glitch */}
            <div className="lg:col-span-5 flex flex-col items-center order-1 lg:order-2">
              <div
                className={`profile-stage profile-mode-${theme.profileLightMode} w-64 h-64 sm:w-80 sm:h-80`}
              >
                {/* Ambient Glow Aura */}
                <div className="profile-aura" aria-hidden="true" />

                {/* Outer Rotating Dashed Golden/Accent Ring */}
                <div className="profile-orbit-outer" aria-hidden="true" />

                {/* Inner Rotating Conic Neon / RGB Ring */}
                <div className="profile-orbit-inner" aria-hidden="true" />

                {/* Prismatic RGB Edge Glow Rim */}
                <div className="profile-rgb-rim" aria-hidden="true" />

                {/* Circular Metallic Frame & Supplied Profile Picture */}
                <div
                  className="profile-image-wrap relative z-10 w-full h-full rounded-full p-2 border-2 overflow-hidden luxury-glass"
                  style={{
                    borderColor: 'var(--border-strong)',
                    boxShadow:
                      '0 0 calc(40px * var(--glow-intensity)) rgba(var(--accent-rgb), 0.35), inset 0 0 24px rgba(var(--accent-rgb), 0.25)',
                  }}
                >
                  {!profileImgError ? (
                    <img
                      src={BRANDING.profileImage}
                      alt="Rizwan Haider (MANI) — Official Profile Portrait"
                      referrerPolicy="no-referrer"
                      onError={() => setProfileImgError(true)}
                      className="profile-image-main w-full h-full object-cover rounded-full select-none"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full flex flex-col items-center justify-center bg-[var(--bg-secondary)] text-center p-4">
                      <CrownEmblem className="w-12 h-12 text-[var(--accent)] mb-2" />
                      <span className="font-display-luxury font-bold text-lg text-metallic-accent">
                        MANI
                      </span>
                      <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                        RIZWAN HAIDER
                      </span>
                    </div>
                  )}
                </div>

                {/* Floating Crown Alias Badge */}
                <div
                  className="absolute -top-3 right-2 z-20 px-3.5 py-1.5 rounded-full luxury-glass flex items-center gap-1.5 border"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <CrownEmblem className="w-3.5 h-3.5 text-[var(--accent-bright)]" />
                  <span className="font-display-luxury text-xs font-bold tracking-wider text-[var(--accent-bright)]">
                    MANI
                  </span>
                </div>

                {/* Floating Bottom Game / Tech Pill */}
                <div
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full luxury-glass border whitespace-nowrap flex items-center gap-2"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span className="font-mono-tech text-[11px] font-medium">
                    RIZWAN HAIDER • PK
                  </span>
                </div>
              </div>

              {/* Interactive Profile Lighting Mode Selector */}
              <div className="mt-9 flex flex-col items-center">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[var(--ink-muted)] mb-2.5">
                  Profile Frame Lighting Mode
                </span>
                <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl luxury-glass">
                  {(
                    [
                      { id: 'gold', label: 'Gold' },
                      { id: 'rgb', label: 'RGB' },
                      { id: 'cyber', label: 'Neon' },
                      { id: 'glitch', label: 'Glitch' },
                      { id: 'stealth', label: 'Stealth' },
                    ] as Array<{ id: ProfileLightMode; label: string }>
                  ).map((m) => {
                    const active = theme.profileLightMode === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => updateTheme({ profileLightMode: m.id })}
                        className="px-3 py-1 rounded-xl font-mono-tech text-[11px] transition-all"
                        style={{
                          background: active
                            ? 'var(--accent)'
                            : 'transparent',
                          color: active ? '#050507' : 'var(--ink-secondary)',
                          fontWeight: active ? 700 : 500,
                        }}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            4. ABOUT ME SECTION
           =================================================================== */}
        <section
          id="about"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          <div className="reveal-item text-center max-w-2xl mx-auto mb-14">
            <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-[var(--accent)] block mb-2">
              01 // PERSONAL DOSSIER
            </span>
            <h2 className="font-heading-cyber text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              ABOUT <span className="text-metallic-accent">RIZWAN HAIDER</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
              Driven by curiosity across software engineering, bot automation,
              competitive mobile gaming, and hands-on smartphone hardware repair.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Executive Narrative Card */}
            <div
              onMouseMove={handleCardSpotlight}
              className="reveal-item lg:col-span-7 luxury-glass luxury-glass-interactive rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border-subtle)] font-mono-tech text-[11px] text-[var(--accent)] mb-5">
                  <User className="w-3.5 h-3.5" />
                  <span>IDENTITY &amp; STORY</span>
                </div>

                <h3 className="font-heading-cyber text-xl sm:text-2xl font-bold mb-4 leading-snug">
                  Building Futuristic Web Experiences, Intelligent Bots &amp;
                  Hardware Solutions from{' '}
                  <span className="text-metallic-accent">Pakistan</span>
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] mb-4">
                  {PERSONAL_INFO.bioLead}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] mb-6">
                  {PERSONAL_INFO.bioDetail}
                </p>
              </div>

              {/* Core Hobbies Quick Pills inside About */}
              <div className="pt-5 border-t border-[var(--border-subtle)]">
                <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--ink-muted)] mb-3">
                  Core Passions &amp; Hobbies
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { icon: Code2, label: 'Web Development' },
                    { icon: Gamepad2, label: 'Gaming (PUBG MOBILE)' },
                    { icon: Wrench, label: 'Mobile Repairing' },
                  ].map((h) => {
                    const Icon = h.icon;
                    return (
                      <span
                        key={h.label}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium"
                        style={{
                          borderColor: 'var(--border-strong)',
                          background: 'rgba(var(--accent-rgb), 0.08)',
                        }}
                      >
                        <Icon className="w-3.5 h-3.5 text-[var(--accent)]" />
                        {h.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Verified Personal Specifications Grid */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              {[
                {
                  label: 'Full Name',
                  value: PERSONAL_INFO.fullName,
                  sub: 'Known as MANI',
                  icon: CrownEmblem,
                },
                {
                  label: 'Age',
                  value: PERSONAL_INFO.age,
                  sub: 'Young Self-Driven Creator',
                  icon: Sparkles,
                },
                {
                  label: 'Country',
                  value: PERSONAL_INFO.country,
                  sub: 'PKT (UTC+5) Timezone',
                  icon: MapPin,
                },
                {
                  label: 'Languages',
                  value: PERSONAL_INFO.languages,
                  sub: 'Native Fluency + Tech English',
                  icon: Globe,
                },
                {
                  label: 'Favourite Game',
                  value: PERSONAL_INFO.favouriteGame,
                  sub: 'Tactical Squad Action',
                  icon: Gamepad2,
                },
              ].map((spec) => {
                const IconComp = spec.icon;
                return (
                  <div
                    key={spec.label}
                    onMouseMove={handleCardSpotlight}
                    className="reveal-item luxury-glass luxury-glass-interactive rounded-2xl p-4 flex items-center gap-4"
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border"
                      style={{
                        borderColor: 'var(--border-strong)',
                        background: 'rgba(var(--accent-rgb), 0.11)',
                        color: 'var(--accent)',
                      }}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[10.5px] uppercase tracking-widest text-[var(--ink-muted)]">
                        {spec.label}
                      </div>
                      <div className="font-heading-cyber text-sm sm:text-base font-bold truncate">
                        {spec.value}
                      </div>
                      <div className="text-xs text-[var(--ink-secondary)] truncate">
                        {spec.sub}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            5. PROFESSIONAL SKILLS SECTION
           =================================================================== */}
        <section
          id="skills"
          ref={skillsSectionRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          <div className="reveal-item flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-[var(--accent)] block mb-2">
                02 // TECHNICAL ARSENAL
              </span>
              <h2 className="font-heading-cyber text-3xl sm:text-4xl font-bold tracking-tight">
                PROFESSIONAL <span className="text-metallic-accent">SKILLS</span>
              </h2>
            </div>

            {/* Skill Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter skills by domain"
              className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl luxury-glass self-start"
            >
              {(
                [
                  'All',
                  'Frontend & Web',
                  'Backend & Bots',
                  'Hardware',
                ] as const
              ).map((cat) => {
                const active = skillCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setSkillCategory(cat)}
                    className="px-3.5 py-1.5 rounded-xl font-mono-tech text-xs transition-all"
                    style={{
                      background: active
                        ? 'var(--accent)'
                        : 'transparent',
                      color: active ? '#050507' : 'var(--ink-secondary)',
                      fontWeight: active ? 700 : 500,
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Selected Skill Spotlight Banner */}
          <div
            className="reveal-item luxury-glass rounded-2xl p-4 sm:p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border"
            style={{
              borderColor: `rgba(${activeSkillDetail.glowRgb}, 0.5)`,
              boxShadow: `0 0 calc(26px * var(--glow-intensity)) rgba(${activeSkillDetail.glowRgb}, 0.14)`,
            }}
          >
            <div className="flex items-start sm:items-center gap-3.5">
              <span
                className="w-3 h-10 rounded-full shrink-0"
                style={{
                  backgroundColor: activeSkillDetail.glowColor,
                  boxShadow: `0 0 14px ${activeSkillDetail.glowColor}`,
                }}
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-heading-cyber text-base sm:text-lg font-bold">
                    {activeSkillDetail.name}
                  </span>
                  <span
                    className="font-mono-tech text-[10px] px-2 py-0.5 rounded-full border"
                    style={{
                      borderColor: `rgba(${activeSkillDetail.glowRgb}, 0.45)`,
                      color: activeSkillDetail.glowColor,
                    }}
                  >
                    {activeSkillDetail.tag}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-1">
                  {activeSkillDetail.summary}
                </p>
              </div>
            </div>
            <div className="font-heading-cyber text-2xl sm:text-3xl font-extrabold shrink-0 self-end sm:self-center" style={{ color: activeSkillDetail.glowColor }}>
              {activeSkillDetail.level}%
            </div>
          </div>

          {/* All 11 Skills Interactive Grid with Individual Neon Glow */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSkills.map((skill) => {
              const isSelected = skill.id === activeSkillDetail.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkillId(skill.id)}
                  onMouseEnter={() => setSelectedSkillId(skill.id)}
                  onMouseMove={handleCardSpotlight}
                  className="reveal-item text-left luxury-glass luxury-glass-interactive rounded-2xl p-5 transition-all group"
                  style={{
                    borderColor: isSelected
                      ? skill.glowColor
                      : `rgba(${skill.glowRgb}, 0.24)`,
                    boxShadow: isSelected
                      ? `0 16px 38px rgba(0,0,0,0.45), 0 0 calc(26px * var(--glow-intensity)) rgba(${skill.glowRgb}, 0.25)`
                      : undefined,
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className="font-mono-tech text-[10px] tracking-widest uppercase px-2.5 py-0.5 rounded-full"
                      style={{
                        background: `rgba(${skill.glowRgb}, 0.14)`,
                        color: skill.glowColor,
                      }}
                    >
                      {skill.tag}
                    </span>
                    <span
                      className="font-mono-tech text-sm font-bold"
                      style={{ color: skill.glowColor }}
                    >
                      {skillsVisible ? `${skill.level}%` : '0%'}
                    </span>
                  </div>

                  <h3 className="font-heading-cyber text-base font-bold mb-2 group-hover:translate-x-0.5 transition-transform">
                    {skill.name}
                  </h3>

                  <p className="text-xs text-[var(--ink-secondary)] line-clamp-2 mb-4 leading-relaxed">
                    {skill.summary}
                  </p>

                  {/* Individual Glowing Progress Bar */}
                  <div
                    className="w-full h-2 rounded-full overflow-hidden"
                    style={{ background: `rgba(${skill.glowRgb}, 0.14)` }}
                  >
                    <div
                      className="skill-bar-fill h-full rounded-full"
                      style={{
                        width: skillsVisible ? `${skill.level}%` : '0%',
                        background: `linear-gradient(90deg, rgba(${skill.glowRgb}, 0.65), ${skill.glowColor})`,
                        boxShadow: `0 0 12px ${skill.glowColor}`,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            6. SERVICES SECTION
           =================================================================== */}
        <section
          id="services"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          <div className="reveal-item text-center max-w-2xl mx-auto mb-14">
            <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-[var(--accent)] block mb-2">
              03 // PREMIUM SOLUTIONS
            </span>
            <h2 className="font-heading-cyber text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              SPECIALIZED <span className="text-metallic-accent">SERVICES</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
              Practical digital engineering and mobile servicing tailored for
              speed, visual impact, and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((srv) => (
              <div
                key={srv.id}
                onMouseMove={handleCardSpotlight}
                className="reveal-item luxury-glass luxury-glass-interactive rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className="font-display-luxury text-2xl font-extrabold px-3 py-1 rounded-xl border"
                      style={{
                        color: srv.accentHex,
                        borderColor: `${srv.accentHex}55`,
                        background: `${srv.accentHex}14`,
                      }}
                    >
                      {srv.number}
                    </span>
                    <Layers
                      className="w-5 h-5 opacity-75"
                      style={{ color: srv.accentHex }}
                    />
                  </div>

                  <h3 className="font-heading-cyber text-lg sm:text-xl font-bold mb-1">
                    {srv.title}
                  </h3>
                  <p
                    className="font-mono-tech text-xs mb-3"
                    style={{ color: srv.accentHex }}
                  >
                    {srv.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed mb-5">
                    {srv.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {srv.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-[var(--ink-primary)]"
                      >
                        <ShieldCheck
                          className="w-4 h-4 shrink-0"
                          style={{ color: srv.accentHex }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`https://wa.me/${
                    BRANDING.whatsappRaw
                  }?text=${encodeURIComponent(srv.whatsappPrompt)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury-outline w-full py-2.5 px-4 rounded-xl font-mono-tech text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <span>Discuss on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--accent)]" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            7. PROJECTS PORTFOLIO SECTION
           =================================================================== */}
        <section
          id="projects"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          <div className="reveal-item flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-[var(--accent)] block mb-2">
                04 // FEATURED BUILDS
              </span>
              <h2 className="font-heading-cyber text-3xl sm:text-4xl font-bold tracking-tight">
                PROJECTS <span className="text-metallic-accent">PORTFOLIO</span>
              </h2>
            </div>

            {/* Project Category Filter */}
            <div className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl luxury-glass self-start">
              {(
                [
                  'All',
                  'Web UI',
                  'WhatsApp Bot',
                  'Backend',
                  'Hardware Utility',
                ] as const
              ).map((cat) => {
                const active = projectFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProjectFilter(cat)}
                    className="px-3.5 py-1.5 rounded-xl font-mono-tech text-xs transition-all"
                    style={{
                      background: active ? 'var(--accent)' : 'transparent',
                      color: active ? '#050507' : 'var(--ink-secondary)',
                      fontWeight: active ? 700 : 500,
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((proj) => (
              <article
                key={proj.id}
                onMouseMove={handleCardSpotlight}
                className="reveal-item luxury-glass luxury-glass-interactive rounded-3xl p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Futuristic Visual Header Banner */}
                  <div
                    className="h-36 rounded-2xl mb-5 p-4 flex flex-col justify-between relative overflow-hidden border"
                    style={{
                      borderColor: `${proj.accent}44`,
                      background: `radial-gradient(circle at 85% 20%, ${proj.accent}35, transparent 60%), linear-gradient(135deg, rgba(10,12,18,0.92), rgba(20,20,28,0.75))`,
                    }}
                  >
                    <div className="flex items-center justify-between relative z-10">
                      <span
                        className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full"
                        style={{
                          background: `${proj.accent}26`,
                          color: proj.accent,
                          border: `1px solid ${proj.accent}55`,
                        }}
                      >
                        {proj.badge}
                      </span>
                      <span className="font-mono-tech text-[10px] text-white/75">
                        {proj.status}
                      </span>
                    </div>

                    <div className="relative z-10 flex items-center gap-2 text-white/90 font-mono-tech text-xs">
                      <Cpu
                        className="w-4 h-4 shrink-0"
                        style={{ color: proj.accent }}
                      />
                      <span className="truncate">{proj.category}</span>
                    </div>
                  </div>

                  <h3 className="font-heading-cyber text-lg font-bold mb-2">
                    {proj.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed mb-4">
                    {proj.summary}
                  </p>

                  {/* Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg font-mono-tech text-[10.5px] border"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          background: 'var(--bg-elevated)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive Project Actions */}
                <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => setInspectedProject(proj)}
                    className="btn-luxury-outline py-2.5 px-3 rounded-xl font-mono-tech text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5"
                  >
                    <Code2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Specs</span>
                  </button>
                  <a
                    href={`https://wa.me/${
                      BRANDING.whatsappRaw
                    }?text=${encodeURIComponent(
                      `Assalam-o-Alaikum Mani! I checked out "${proj.title}" in your portfolio and want to build something similar.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-luxury-primary py-2.5 px-3 rounded-xl font-mono-tech text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ===================================================================
            8. HOBBIES SECTION
           =================================================================== */}
        <section
          id="hobbies"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          <div className="reveal-item text-center max-w-2xl mx-auto mb-14">
            <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-[var(--accent)] block mb-2">
              05 // BEYOND THE CODE
            </span>
            <h2 className="font-heading-cyber text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              PERSONAL <span className="text-metallic-accent">HOBBIES</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
              Three hands-on pursuits that sharpen my creativity, reaction speed,
              and technical precision every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOBBIES_DATA.map((hobby, idx) => {
              const Icon =
                idx === 0 ? Code2 : idx === 1 ? Gamepad2 : Smartphone;
              return (
                <div
                  key={hobby.id}
                  onMouseMove={handleCardSpotlight}
                  className="reveal-item luxury-glass luxury-glass-interactive rounded-3xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center border"
                        style={{
                          borderColor: `${hobby.accent}66`,
                          background: `${hobby.accent}18`,
                          color: hobby.accent,
                          boxShadow: `0 0 24px ${hobby.accent}33`,
                        }}
                      >
                        <Icon className="w-7 h-7" />
                      </div>
                      <span
                        className="font-mono-tech text-[10.5px] uppercase tracking-wider px-3 py-1 rounded-full border"
                        style={{
                          borderColor: `${hobby.accent}44`,
                          color: hobby.accent,
                        }}
                      >
                        {hobby.metrics}
                      </span>
                    </div>

                    <h3 className="font-heading-cyber text-xl font-bold mb-1">
                      {hobby.title}
                    </h3>
                    <p className="font-mono-tech text-xs text-[var(--accent)] mb-3">
                      {hobby.subtitle}
                    </p>
                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-6">
                      {hobby.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-subtle)]">
                    {hobby.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-1 rounded-lg font-mono-tech text-[11px]"
                        style={{
                          background: 'var(--bg-elevated)',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        • {h}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ===================================================================
            9. GAMING PROFILE SECTION (PUBG MOBILE TACTICAL HUD)
           =================================================================== */}
        <section
          id="gaming"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          <div
            onMouseMove={handleCardSpotlight}
            className="reveal-item luxury-glass luxury-glass-interactive rounded-[2rem] p-6 sm:p-10 lg:p-12 border relative overflow-hidden"
            style={{
              borderColor: 'var(--border-strong)',
            }}
          >
            {/* Tactical Corner Crosshair Watermark */}
            <TacticalReticleIcon className="w-56 h-56 absolute -right-12 -bottom-12 opacity-[0.06] text-[var(--accent)] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              {/* Left Tactical Identity */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-strong)] bg-[rgba(var(--accent-rgb),0.1)] font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent-bright)] mb-4">
                  <TacticalReticleIcon className="w-4 h-4 text-[var(--accent)]" />
                  <span>06 // BATTLEGROUND TELEMETRY</span>
                </div>

                <h2 className="font-heading-cyber text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
                  GAMING PROFILE:{' '}
                  <span className="text-metallic-accent">PUBG MOBILE</span>
                </h2>

                <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-6">
                  PUBG MOBILE is my favourite competitive battleground — where
                  fast decision-making, squad communication in Urdu &amp;
                  Punjabi, and precision aim come together.
                </p>

                {/* Tactical Stat Blocks */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-7">
                  <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                    <div className="font-mono-tech text-[10px] uppercase text-[var(--ink-muted)]">
                      FAVOURITE TITLE
                    </div>
                    <div className="font-heading-cyber text-sm font-bold text-[var(--accent-bright)] mt-0.5">
                      PUBG MOBILE
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                    <div className="font-mono-tech text-[10px] uppercase text-[var(--ink-muted)]">
                      OPERATOR ALIAS
                    </div>
                    <div className="font-heading-cyber text-sm font-bold mt-0.5">
                      ♛ MANI ♛
                    </div>
                  </div>
                  <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] col-span-2 sm:col-span-1">
                    <div className="font-mono-tech text-[10px] uppercase text-[var(--ink-muted)]">
                      SQUAD COMMS
                    </div>
                    <div className="font-heading-cyber text-sm font-bold mt-0.5">
                      Urdu &amp; Punjabi
                    </div>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${
                    BRANDING.whatsappRaw
                  }?text=${encodeURIComponent(
                    'Assalam-o-Alaikum Mani! Saw your PUBG MOBILE Gaming Profile on your portfolio — let’s squad up!'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxury-primary inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-mono-tech text-xs uppercase tracking-wider"
                >
                  <Gamepad2 className="w-4 h-4" />
                  <span>Squad Up via WhatsApp</span>
                </a>
              </div>

              {/* Right Interactive Tactical HUD Console */}
              <div className="lg:col-span-6">
                <div
                  className="rounded-2xl p-5 sm:p-6 border"
                  style={{
                    background: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  {/* Console Tabs */}
                  <div className="flex flex-wrap gap-2 pb-4 mb-5 border-b border-[var(--border-subtle)]">
                    {[
                      { id: 'combat', label: 'Combat Playstyle' },
                      { id: 'squad', label: 'Squad Strategy' },
                      { id: 'setup', label: 'Mobile Optimization' },
                    ].map((tab) => {
                      const active = gamingTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() =>
                            setGamingTab(
                              tab.id as 'combat' | 'squad' | 'setup'
                            )
                          }
                          className="px-3.5 py-1.5 rounded-xl font-mono-tech text-xs transition-all"
                          style={{
                            background: active
                              ? 'var(--accent)'
                              : 'transparent',
                            color: active ? '#050507' : 'var(--ink-secondary)',
                            fontWeight: active ? 700 : 500,
                          }}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {gamingTab === 'combat' && (
                    <div className="space-y-4">
                      <h3 className="font-heading-cyber text-lg font-bold">
                        Close-Quarters Reflexes &amp; Mid-Range Sprays
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                        Focused on fast peeking, disciplined recoil control, and
                        confident compound pushes during high-pressure final
                        circles.
                      </p>
                      <div className="space-y-2.5 pt-1">
                        {[
                          { label: 'Close-Range CQC Reflex', pct: 94 },
                          { label: 'Mid-Range Recoil Control', pct: 90 },
                          { label: 'Final Zone Positioning', pct: 92 },
                        ].map((stat) => (
                          <div key={stat.label}>
                            <div className="flex justify-between font-mono-tech text-xs mb-1">
                              <span>{stat.label}</span>
                              <span className="text-[var(--accent)]">
                                {stat.pct}%
                              </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-black/30 overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${stat.pct}%`,
                                  background:
                                    'linear-gradient(90deg, var(--accent-deep), var(--accent-bright))',
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {gamingTab === 'squad' && (
                    <div className="space-y-3.5">
                      <h3 className="font-heading-cyber text-lg font-bold">
                        Coordinated 4-Player Rotations
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                        Clear voice callouts in Urdu and Punjabi keep squad
                        rotations sharp, from hot-drop survival to coordinated
                        smoke revives and ridge control.
                      </p>
                      <div className="grid grid-cols-2 gap-2.5 pt-2">
                        <div className="p-3 rounded-xl border border-[var(--border-subtle)]">
                          <div className="font-mono-tech text-[10px] text-[var(--accent)]">
                            ROLE FOCUS
                          </div>
                          <div className="text-xs font-semibold mt-0.5">
                            Assaulter / Fragger
                          </div>
                        </div>
                        <div className="p-3 rounded-xl border border-[var(--border-subtle)]">
                          <div className="font-mono-tech text-[10px] text-[var(--accent)]">
                            FAVOURITE MODE
                          </div>
                          <div className="text-xs font-semibold mt-0.5">
                            Classic Ranked Squads
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {gamingTab === 'setup' && (
                    <div className="space-y-3.5">
                      <h3 className="font-heading-cyber text-lg font-bold">
                        Hardware-Tuned Mobile Performance
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                        Combining mobile repairing knowledge with gaming ensures
                        peak touch responsiveness, clean thermal performance,
                        and zero-lag frame pacing during intense matches.
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {[
                          'High Frame-Rate Priority',
                          'Responsive Multi-Touch HUD',
                          'Thermal & Battery Care',
                        ].map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-lg font-mono-tech text-[11px] border border-[var(--border-subtle)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            10. SOCIAL MEDIA INTEGRATION SECTION
           =================================================================== */}
        <section
          id="socials"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          <div className="reveal-item text-center max-w-2xl mx-auto mb-14">
            <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-[var(--accent)] block mb-2">
              07 // NEON NETWORK HUB
            </span>
            <h2 className="font-heading-cyber text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              OFFICIAL <span className="text-metallic-accent">SOCIAL MEDIA</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
              Connect directly across WhatsApp, WhatsApp Channel, TikTok,
              YouTube, and Facebook — each channel verified and one tap away.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOCIAL_PLATFORMS.map((platform) => (
              <div
                key={platform.id}
                onMouseMove={handleCardSpotlight}
                className="reveal-item social-card luxury-glass rounded-3xl p-6 flex flex-col justify-between group"
                style={
                  {
                    '--plat-rgb': platform.neonRgb,
                  } as React.CSSProperties
                }
              >
                {/* Top Platform Neon Glow Accent Bar */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-6 right-6 h-[2px] rounded-full transition-all duration-300 group-hover:left-0 group-hover:right-0"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${platform.neonHex}, ${platform.secondaryHex}, transparent)`,
                    boxShadow: `0 0 16px ${platform.neonHex}`,
                  }}
                />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="w-13 h-13 rounded-2xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-110"
                      style={{
                        borderColor: `rgba(${platform.neonRgb}, 0.55)`,
                        background: `rgba(${platform.neonRgb}, 0.14)`,
                        color: platform.neonHex,
                        boxShadow: `0 0 22px rgba(${platform.neonRgb}, 0.32)`,
                      }}
                    >
                      {renderSocialIcon(platform.id)}
                    </div>

                    <span
                      className="font-mono-tech text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border cyber-glitch"
                      data-text={platform.badge}
                      style={{
                        borderColor: `rgba(${platform.neonRgb}, 0.45)`,
                        background: `rgba(${platform.neonRgb}, 0.1)`,
                        color: platform.neonHex,
                      }}
                    >
                      {platform.badge}
                    </span>
                  </div>

                  <h3 className="font-heading-cyber text-xl font-bold mb-1">
                    {platform.name}
                  </h3>
                  <p
                    className="font-mono-tech text-xs font-semibold mb-3"
                    style={{ color: platform.neonHex }}
                  >
                    {platform.handle}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed mb-6">
                    {platform.description}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl font-mono-tech text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all hover:brightness-110"
                    style={{
                      background: `linear-gradient(135deg, ${platform.neonHex}, ${platform.secondaryHex})`,
                      color:
                        platform.id === 'facebook' || platform.id === 'youtube'
                          ? '#FFFFFF'
                          : '#04120B',
                      boxShadow: `0 8px 24px rgba(${platform.neonRgb}, 0.35)`,
                    }}
                  >
                    <span>{platform.ctaLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  {platform.id === 'whatsapp-direct' && (
                    <button
                      type="button"
                      onClick={handleCopyWhatsApp}
                      aria-label="Copy WhatsApp Number"
                      title="Copy WhatsApp Number (923406817434)"
                      className="w-11 h-11 rounded-xl border flex items-center justify-center transition-colors"
                      style={{
                        borderColor: `rgba(${platform.neonRgb}, 0.5)`,
                        background: `rgba(${platform.neonRgb}, 0.1)`,
                        color: platform.neonHex,
                      }}
                    >
                      {copiedWa ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================================
            11. CONTACT SECTION
           =================================================================== */}
        <section
          id="contact"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          <div className="reveal-item text-center max-w-2xl mx-auto mb-14">
            <span className="font-mono-tech text-xs uppercase tracking-[0.3em] text-[var(--accent)] block mb-2">
              08 // DIRECT TRANSMISSION
            </span>
            <h2 className="font-heading-cyber text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              CONTACT <span className="text-metallic-accent">MANI</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
              Have a website project, custom WhatsApp bot idea, or mobile
              servicing question? Reach out directly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Direct Contact Card */}
            <div className="reveal-item lg:col-span-5 luxury-glass rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="font-heading-cyber text-xl font-bold mb-2">
                  Instant WhatsApp Hotline
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                  For the fastest response from Rizwan Haider (MANI), start a
                  direct WhatsApp chat or copy the international number below.
                </p>
              </div>

              {/* WhatsApp Number Display & Copy Box */}
              <div
                className="p-4 rounded-2xl border flex items-center justify-between gap-3"
                style={{
                  borderColor: 'rgba(37, 211, 102, 0.4)',
                  background: 'rgba(37, 211, 102, 0.08)',
                }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#25D366]/20 text-[#25D366] shrink-0">
                    <WhatsAppIcon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                      WhatsApp International
                    </div>
                    <div className="font-mono-tech text-sm sm:text-base font-bold truncate">
                      {BRANDING.whatsappRaw}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyWhatsApp}
                  className="px-3.5 py-2 rounded-xl font-mono-tech text-xs font-semibold border transition-all shrink-0 flex items-center gap-1.5"
                  style={{
                    borderColor: 'rgba(37, 211, 102, 0.5)',
                    background: copiedWa
                      ? '#25D366'
                      : 'rgba(37, 211, 102, 0.14)',
                    color: copiedWa ? '#04120B' : '#25D366',
                  }}
                >
                  {copiedWa ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={BRANDING.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl font-mono-tech text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2.5 transition-transform hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(135deg, #25D366, #128C7E)',
                  color: '#04120B',
                  boxShadow: '0 10px 28px rgba(37, 211, 102, 0.35)',
                }}
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Launch Direct WhatsApp Chat</span>
              </a>

              {/* Location & Availability Metadata */}
              <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3 text-xs sm:text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--ink-muted)]">Country:</span>
                  <span className="font-semibold">Pakistan</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--ink-muted)]">Languages:</span>
                  <span className="font-semibold">Urdu &amp; Punjabi</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--ink-muted)]">Local Clock:</span>
                  <span className="font-mono-tech text-[var(--accent)]">
                    {clockText} ({usePktTime ? 'PKT' : 'LOCAL'})
                  </span>
                </div>
              </div>
            </div>

            {/* Right Validated Inquiry Form */}
            <div className="reveal-item lg:col-span-7 luxury-glass rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <div>
                  <h3 className="font-heading-cyber text-xl font-bold">
                    Project &amp; Message Composer
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                    Validated inquiry builder with optional webhook backend or
                    instant WhatsApp dispatch.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowBackendConfig((prev) => !prev)}
                  className="px-3 py-1.5 rounded-lg border font-mono-tech text-[11px] transition-colors hover:border-[var(--accent)]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {showBackendConfig
                    ? 'Hide Backend Config'
                    : 'Configure Backend URL'}
                </button>
              </div>

              {/* Optional Real Backend Endpoint Configuration */}
              {showBackendConfig && (
                <div
                  className="mb-6 p-4 rounded-2xl border space-y-2"
                  style={{
                    background: 'var(--bg-elevated)',
                    borderColor: 'var(--border-strong)',
                  }}
                >
                  <label
                    htmlFor="webhook-endpoint-input"
                    className="block font-mono-tech text-xs text-[var(--accent)]"
                  >
                    Optional Form Backend / Webhook URL (e.g. Formspree)
                  </label>
                  <input
                    id="webhook-endpoint-input"
                    type="url"
                    placeholder="https://formspree.io/f/your-endpoint-id"
                    value={customWebhookUrl}
                    onChange={(e) => setCustomWebhookUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border bg-transparent font-mono-tech text-xs focus:outline-none focus:border-[var(--accent)]"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  />
                  <p className="text-[11px] text-[var(--ink-muted)]">
                    Note: Without a configured server endpoint, form submissions
                    cannot send emails silently from static HTML. Leave blank to
                    dispatch your validated message via WhatsApp or copy it.
                  </p>
                </div>
              )}

              <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-secondary)] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => {
                        setContactForm((p) => ({ ...p, name: e.target.value }));
                        if (contactErrors.name) {
                          setContactErrors((er) => ({ ...er, name: '' }));
                        }
                      }}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 rounded-xl border bg-[var(--bg-elevated)] text-sm focus:outline-none focus:border-[var(--accent)]"
                      style={{
                        borderColor: contactErrors.name
                          ? '#F43F5E'
                          : 'var(--border-subtle)',
                      }}
                    />
                    {contactErrors.name && (
                      <p className="text-xs text-rose-400 mt-1">
                        {contactErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-secondary)] mb-1.5"
                    >
                      Your Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => {
                        setContactForm((p) => ({
                          ...p,
                          email: e.target.value,
                        }));
                        if (contactErrors.email) {
                          setContactErrors((er) => ({ ...er, email: '' }));
                        }
                      }}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border bg-[var(--bg-elevated)] text-sm focus:outline-none focus:border-[var(--accent)]"
                      style={{
                        borderColor: contactErrors.email
                          ? '#F43F5E'
                          : 'var(--border-subtle)',
                      }}
                    />
                    {contactErrors.email && (
                      <p className="text-xs text-rose-400 mt-1">
                        {contactErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-secondary)] mb-1.5"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={contactForm.topic}
                    onChange={(e) =>
                      setContactForm((p) => ({ ...p, topic: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-xl border bg-[var(--bg-elevated)] text-sm focus:outline-none focus:border-[var(--accent)]"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <option value="Website Development">
                      Website Development
                    </option>
                    <option value="WhatsApp Bot Development">
                      WhatsApp Bot Development
                    </option>
                    <option value="Python / Node.js Backend">
                      Python / Node.js Backend
                    </option>
                    <option value="Mobile Repairing Inquiry">
                      Mobile Repairing Inquiry
                    </option>
                    <option value="PUBG Mobile / General Chat">
                      PUBG Mobile / General Chat
                    </option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label
                      htmlFor="contact-message"
                      className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-secondary)]"
                    >
                      Message *
                    </label>
                    <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                      {contactForm.message.length} chars
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => {
                      setContactForm((p) => ({
                        ...p,
                        message: e.target.value,
                      }));
                      if (contactErrors.message) {
                        setContactErrors((er) => ({ ...er, message: '' }));
                      }
                    }}
                    placeholder="Describe your project, bot features, or message for Mani..."
                    className="w-full px-4 py-3 rounded-xl border bg-[var(--bg-elevated)] text-sm focus:outline-none focus:border-[var(--accent)] resize-y"
                    style={{
                      borderColor: contactErrors.message
                        ? '#F43F5E'
                        : 'var(--border-subtle)',
                    }}
                  />
                  {contactErrors.message && (
                    <p className="text-xs text-rose-400 mt-1">
                      {contactErrors.message}
                    </p>
                  )}
                </div>

                {/* Transparent Backend Status Notice */}
                {contactStatus.type !== 'idle' && (
                  <div
                    role="status"
                    className="p-4 rounded-2xl border text-xs leading-relaxed"
                    style={{
                      borderColor:
                        contactStatus.type === 'error'
                          ? 'rgba(244,63,94,0.5)'
                          : 'var(--border-strong)',
                      background:
                        contactStatus.type === 'error'
                          ? 'rgba(244,63,94,0.1)'
                          : 'rgba(var(--accent-rgb), 0.1)',
                    }}
                  >
                    {contactStatus.note}
                  </div>
                )}

                {/* Honest & Working Form Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={contactStatus.type === 'sending'}
                    className="btn-luxury-primary px-6 py-3.5 rounded-xl font-mono-tech text-xs uppercase tracking-wider inline-flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {customWebhookUrl.trim()
                        ? 'Submit to Backend'
                        : 'Validate Form'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSendViaWhatsApp}
                    className="btn-luxury-outline px-5 py-3.5 rounded-xl font-mono-tech text-xs uppercase tracking-wider inline-flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 text-[#25D366]" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyInquiry}
                    className="btn-luxury-outline px-4 py-3.5 rounded-xl font-mono-tech text-xs uppercase tracking-wider inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4 text-[var(--accent)]" />
                    <span>Copy Message</span>
                  </button>
                </div>

                {!customWebhookUrl.trim() && (
                  <p className="text-[11px] text-[var(--ink-muted)] pt-1">
                    Backend Transparency: Direct server-side email submission
                    requires configuring a backend webhook URL above. Instant
                    WhatsApp dispatch works immediately with zero server setup.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          12. FOOTER WITH REQUIRED BRANDING
         ===================================================================== */}
      <footer
        className="relative z-10 mt-12 border-t"
        style={{
          borderColor: 'var(--border-subtle)',
          background: 'var(--bg-panel-strong)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-[var(--border-subtle)]">
            {/* Brand Title */}
            <div className="flex items-center gap-3 text-center md:text-left">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center border shrink-0"
                style={{
                  borderColor: 'var(--border-strong)',
                  background: 'rgba(var(--accent-rgb), 0.12)',
                }}
              >
                <CrownEmblem className="w-6 h-6 text-[var(--accent-bright)] crown-halo" />
              </div>
              <div>
                <div className="font-display-luxury font-bold text-base sm:text-lg text-metallic-accent">
                  {BRANDING.siteTitle}
                </div>
                <div className="font-mono-tech text-xs text-[var(--ink-muted)]">
                  RIZWAN HAIDER • PAKISTAN
                </div>
              </div>
            </div>

            {/* Quick Section Links */}
            <div className="flex flex-wrap justify-center gap-4 text-xs font-mono-tech text-[var(--ink-secondary)]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="hover:text-[var(--accent)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Required Final Branding Plaque */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
            <p className="font-mono-tech text-xs text-[var(--ink-muted)]">
              © {new Date().getFullYear()} RIZWAN HAIDER (MANI). All Rights
              Reserved.
            </p>

            <div
              className="px-5 py-2.5 rounded-full border font-heading-cyber text-xs sm:text-sm tracking-wider"
              style={{
                borderColor: 'var(--border-strong)',
                background: 'rgba(var(--accent-rgb), 0.1)',
                boxShadow:
                  '0 0 calc(24px * var(--glow-intensity)) rgba(var(--accent-rgb), 0.2)',
              }}
            >
              <span className="text-metallic-accent font-bold">
                {BRANDING.footerSignature}
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          PROJECT ARCHITECTURE INSPECTOR MODAL
         ===================================================================== */}
      {inspectedProject && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={inspectedProject.title}
        >
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setInspectedProject(null)}
          />
          <div
            className="relative z-10 w-full max-w-lg rounded-3xl p-6 sm:p-8 border luxury-glass space-y-5"
            style={{
              background: 'var(--bg-panel-strong)',
              borderColor: inspectedProject.accent,
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span
                  className="inline-block font-mono-tech text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full mb-2"
                  style={{
                    background: `${inspectedProject.accent}24`,
                    color: inspectedProject.accent,
                  }}
                >
                  {inspectedProject.badge} • {inspectedProject.status}
                </span>
                <h3 className="font-heading-cyber text-xl font-bold">
                  {inspectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedProject(null)}
                aria-label="Close Project Specs"
                className="w-9 h-9 rounded-xl border border-[var(--border-subtle)] flex items-center justify-center hover:border-[var(--accent)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              {inspectedProject.summary}
            </p>

            <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              <div className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[var(--accent)] mb-1">
                Technical Architecture
              </div>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                {inspectedProject.architecture}
              </p>
            </div>

            <div>
              <div className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                Key Capabilities
              </div>
              <ul className="space-y-1.5">
                {inspectedProject.highlights.map((h) => (
                  <li key={h} className="text-xs flex items-center gap-2">
                    <Check
                      className="w-4 h-4 shrink-0"
                      style={{ color: inspectedProject.accent }}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href={`https://wa.me/${
                  BRANDING.whatsappRaw
                }?text=${encodeURIComponent(
                  `Assalam-o-Alaikum Mani! I inspected "${inspectedProject.title}" on your portfolio and would like to discuss a project.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxury-primary flex-1 py-3 px-4 rounded-xl font-mono-tech text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Discuss This Project</span>
              </a>
              <button
                type="button"
                onClick={() => setInspectedProject(null)}
                className="btn-luxury-outline py-3 px-5 rounded-xl font-mono-tech text-xs uppercase"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          THEME CUSTOMIZATION STUDIO DRAWER
         ===================================================================== */}
      <ThemeStudio
        isOpen={themeStudioOpen}
        onClose={() => setThemeStudioOpen(false)}
        settings={theme}
        onUpdate={updateTheme}
        onReset={resetTheme}
        onSaveExplicit={saveThemeExplicit}
      />

      {/* =====================================================================
          FLOATING BACK-TO-TOP & THEME LAUNCHER DOCK
         ===================================================================== */}
      <div className="fixed bottom-5 right-4 sm:right-6 z-[80] flex flex-col items-center gap-2.5">
        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            title="Back to Top"
            className="w-11 h-11 rounded-full luxury-glass flex items-center justify-center border transition-transform hover:-translate-y-1"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--accent-bright)',
              boxShadow:
                '0 0 calc(22px * var(--glow-intensity)) rgba(var(--accent-rgb), 0.35)',
            }}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setThemeStudioOpen(true)}
          aria-label="Open Theme Customization Studio"
          title="Customize Theme & Colors"
          className="w-12 h-12 rounded-full btn-luxury-primary flex items-center justify-center"
        >
          <Palette className="w-5 h-5" />
        </button>
      </div>

      {/* =====================================================================
          FLOATING TOAST NOTIFICATION
         ===================================================================== */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[115] px-4 py-2.5 rounded-full luxury-glass border font-mono-tech text-xs flex items-center gap-2 shadow-2xl"
          style={{
            borderColor: 'var(--accent)',
            color: 'var(--ink-primary)',
          }}
        >
          <Sparkles className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
