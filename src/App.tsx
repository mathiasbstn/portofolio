import React, { lazy, Suspense, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  Check,
  ClipboardCheck,
  Copy,
  Gamepad2,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CERTIFICATIONS,
  COMMUNITY_ACTIVITIES,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
  UI_COPY,
  type CaseStudy,
  type ExperienceItem,
  type Language,
  type ProjectCategory,
  type SkillGroup,
} from './data/portfolio';
import { AmbientCursorGlow } from './components/AmbientCursorGlow';
import { ScrollSideIcons } from './components/ScrollSideIcons';
import { SpotlightCard } from './components/SpotlightCard';
import { CaseStudyBanner } from './components/CaseStudyBanner';
import { Reveal } from './components/Reveal';
import { LazySection } from './components/LazySection';
import { AccLogo, GueLogo, SaltLogo } from './components/BrandLogos';

// Code-split heavy below-the-fold & on-demand components
const QAArtifactsShowcase = lazy(() =>
  import('./components/QAArtifactsShowcase').then((m) => ({
    default: m.QAArtifactsShowcase,
  }))
);
const CaseStudyModal = lazy(() =>
  import('./components/CaseStudyModal').then((m) => ({
    default: m.CaseStudyModal,
  }))
);

function SkillIcon({ name }: { name: SkillGroup['icon'] }) {
  const cls = 'h-5 w-5 text-emerald-600 dark:text-emerald-400';
  switch (name) {
    case 'gamepad':
      return <Gamepad2 className={cls} />;
    case 'bot':
      return <Bot className={cls} />;
    case 'sparkles':
      return <Sparkles className={cls} />;
    case 'clipboard':
      return <ClipboardCheck className={cls} />;
  }
}

function CompanyLogo({ id }: { id: ExperienceItem['id'] }) {
  switch (id) {
    case 'salt':
      return <SaltLogo className="h-12 w-12" />;
    case 'gue':
      return <GueLogo className="h-12 w-12" />;
    case 'acc':
      return <AccLogo className="h-12 w-12" />;
  }
}

export default function App() {
  // Light mode default — bright, clean, easy to read for HR & recruiters
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState<Language>('en');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');
  const [langSpinCount, setLangSpinCount] = useState(0);

  /**
   * Reusable silky radial View Transition helper anchored to the clicked button.
   */
  const runRadialTransition = (
    e: React.MouseEvent<HTMLButtonElement>,
    updateDom: () => void,
    options: { duration: number; softFade?: boolean }
  ) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition || prefersReducedMotion) {
      updateDom();
      return false;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      updateDom();
    });

    transition.ready.then(() => {
      const keyframes: Keyframe[] = options.softFade
        ? [
            {
              clipPath: `circle(0px at ${x}px ${y}px)`,
              opacity: 0.45,
            },
            {
              clipPath: `circle(${endRadius}px at ${x}px ${y}px)`,
              opacity: 1,
            },
          ]
        : [
            {
              clipPath: `circle(0px at ${x}px ${y}px)`,
              opacity: 0.85,
            },
            {
              clipPath: `circle(${endRadius}px at ${x}px ${y}px)`,
              opacity: 1,
            },
          ];

      document.documentElement.animate(keyframes, {
        duration: options.duration,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        pseudoElement: '::view-transition-new(root)',
      });
    });

    return true;
  };

  const handleToggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextDark = !darkMode;
    const root = document.documentElement;

    const usedViewTransition = runRadialTransition(
      e,
      () => {
        flushSync(() => {
          setDarkMode(nextDark);
        });
        root.classList.toggle('dark', nextDark);
      },
      { duration: 780 }
    );

    if (!usedViewTransition) {
      root.classList.add('theme-transition');
      setTimeout(() => root.classList.remove('theme-transition'), 360);
    }
  };

  const handleToggleLanguage = (e: React.MouseEvent<HTMLButtonElement>) => {
    const nextLang: Language = lang === 'en' ? 'id' : 'en';
    setLangSpinCount((c) => c + 1);

    runRadialTransition(
      e,
      () => {
        flushSync(() => {
          setLang(nextLang);
        });
      },
      { duration: 640, softFade: true }
    );
  };

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const sectionIds = ['cases', 'craft', 'skills', 'experience', 'contact'];
    const handleScroll = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      const scrollY = window.scrollY + 180;
      let current = 'top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProjects =
    activeCategory === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === activeCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const categories: { id: ProjectCategory; label: { en: string; id: string } }[] = [
    { id: 'all', label: { en: 'All', id: 'Semua' } },
    { id: 'dunia-games', label: { en: 'Dunia Games', id: 'Dunia Games' } },
    { id: 'healthtech', label: { en: 'Health Apps', id: 'Kesehatan' } },
    { id: 'fintech', label: { en: 'Finance', id: 'Finansial' } },
    { id: 'ai-workflow', label: { en: 'AI Initiative', id: 'Inisiatif AI' } },
  ];

  const navItems = [
    { id: 'cases', label: UI_COPY.nav.cases[lang] },
    { id: 'craft', label: UI_COPY.nav.craft[lang] },
    { id: 'skills', label: UI_COPY.nav.skills[lang] },
    { id: 'experience', label: UI_COPY.nav.experience[lang] },
    { id: 'contact', label: UI_COPY.nav.contact[lang] },
  ];

  return (
    <div className="relative min-h-screen bg-white text-slate-900 dark:bg-[#090e17] dark:text-slate-100">
      {/* Very soft top wash (clean & calm, not distracting) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[420px] bg-[radial-gradient(ellipse_65%_50%_at_50%_-15%,rgba(16,185,129,0.07),transparent_70%)] dark:bg-[radial-gradient(ellipse_65%_50%_at_50%_-15%,rgba(16,185,129,0.12),transparent_70%)]"
      />

      {/* Subtle cursor spotlight */}
      <AmbientCursorGlow />

      {/* Playful QA floating icons on wide desktop margins (hidden on mobile/tablet) */}
      <ScrollSideIcons />

      {/* Clean Floating Glass Navbar */}
      <header className="fixed inset-x-0 top-4 z-40 px-4 sm:px-6">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between rounded-2xl border border-slate-200/80 bg-white/85 px-4 shadow-lg shadow-slate-900/[0.04] backdrop-blur-xl sm:px-5 dark:border-white/[0.08] dark:bg-[#111827]/80 dark:shadow-black/40">
          {/* Clean Editorial Brand Wordmark */}
          <a
            href="#top"
            className="group inline-flex items-baseline text-lg font-extrabold tracking-tight text-slate-900 transition-opacity hover:opacity-85 dark:text-white"
          >
            <span>Mathias</span>
            <span className="font-bold text-slate-500 transition-colors group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-white">
              S
            </span>
            <span className="text-emerald-600 dark:text-emerald-400">.</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300'
                      : 'text-slate-600 hover:-translate-y-0.5 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleLanguage}
              title="Switch Language"
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50/90 px-3 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300"
            >
              <Globe
                className="h-3.5 w-3.5 transition-transform duration-500 ease-out"
                style={{ transform: `rotate(${langSpinCount * 180}deg)` }}
              />
              <span>{lang.toUpperCase()}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label="Toggle color theme"
              className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50/90 text-slate-700 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300"
            >
              <Sun
                className={`absolute h-4 w-4 transition-all duration-500 ease-out ${
                  darkMode
                    ? 'rotate-0 scale-100 opacity-100'
                    : '-rotate-90 scale-0 opacity-0'
                }`}
              />
              <Moon
                className={`absolute h-4 w-4 transition-all duration-500 ease-out ${
                  darkMode
                    ? 'rotate-90 scale-0 opacity-0'
                    : 'rotate-0 scale-100 opacity-100'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="relative z-10 mx-auto max-w-5xl px-5 pb-14 pt-24 sm:px-6 sm:pb-20 sm:pt-36">
        {/* CLEAN, AIRY HERO SECTION */}
        <section className="grid items-center gap-8 pb-10 pt-2 sm:gap-12 sm:pb-16 sm:pt-4 lg:grid-cols-12 lg:gap-14 lg:pb-24">
          <div className="lg:col-span-7">
            {/* Calm Status Pill (No blinking/pinging dot) */}
            <div
              className="hero-rise inline-flex items-center gap-2 rounded-full border border-emerald-200/90 bg-emerald-50/80 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300"
              style={{ '--d': 0 } as React.CSSProperties}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              <span>{PROFILE.availability[lang]}</span>
            </div>

            {/* Clean Display Headline */}
            <h1
              className="hero-rise mt-6 text-4xl font-extrabold leading-[1.14] tracking-tight text-slate-900 sm:text-5xl dark:text-white"
              style={{ '--d': 90 } as React.CSSProperties}
            >
              <span className="block">
                {lang === 'en' ? `Hi, I'm ${PROFILE.fullName}.` : `Halo, saya ${PROFILE.fullName}.`}
              </span>
              <span className="mt-1.5 block text-emerald-600 dark:text-emerald-400">
                {PROFILE.role[lang]}.
              </span>
            </h1>

            {/* Crisp, Easy-to-Read Bio */}
            <p
              className="hero-rise mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400"
              style={{ '--d': 170 } as React.CSSProperties}
            >
              {PROFILE.bio[lang]}
            </p>

            {/* Simple Action Buttons */}
            <div
              className="hero-rise mt-8 flex flex-wrap items-center gap-3"
              style={{ '--d': 240 } as React.CSSProperties}
            >
              <a
                href="#cases"
                className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-slate-900/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-lg dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-emerald-400/40"
              >
                <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-900 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Framed Portrait Card */}
          <div className="hero-pop lg:col-span-5" style={{ '--d': 180 } as React.CSSProperties}>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="block"
            >
              <SpotlightCard className="p-4 sm:p-5">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 dark:border-white/10 dark:bg-slate-900">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.fullName}
                    fetchPriority="high"
                    decoding="async"
                    className="aspect-square w-full origin-[50%_18%] scale-100 object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.48]"
                  />
                  <div className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between rounded-xl border border-white/15 bg-slate-900/75 px-3.5 py-2 text-xs font-medium text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <span>View LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400" />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 px-1">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      {PROFILE.subRole[lang]}
                    </div>
                    <div className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>{PROFILE.location}</span>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-extrabold tracking-tight text-slate-800 dark:bg-white/[0.08] dark:text-slate-200">
                    {PROFILE.initials}
                    <span className="text-emerald-600 dark:text-emerald-400">.</span>
                  </span>
                </div>
              </SpotlightCard>
            </a>
          </div>
        </section>

        <hr className="my-10 border-slate-200/80 sm:my-16 dark:border-white/[0.07]" />

        {/* SELECTED WORK & INITIATIVES */}
        <section id="cases" className="scroll-mt-24 sm:scroll-mt-28">
          <Reveal>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                  {UI_COPY.sections.casesTag[lang]}
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  {UI_COPY.sections.casesTitle[lang]}
                </h2>
                <p className="mt-2 max-w-xl text-base text-slate-600 dark:text-slate-400">
                  {UI_COPY.sections.casesSubtitle[lang]}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => {
                  const active = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                        active
                          ? 'bg-slate-900 text-white shadow-xs dark:bg-emerald-500 dark:text-slate-950'
                          : 'border border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-900 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-400 dark:hover:text-slate-100'
                      }`}
                    >
                      {cat.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div className="mt-7 space-y-5 sm:mt-10 sm:space-y-6">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 80}>
                <SpotlightCard
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className="cursor-pointer p-0"
                >
                  <div className="grid md:grid-cols-12">
                    <div className="md:col-span-5">
                      <CaseStudyBanner
                        category={project.category}
                        statusBadge={project.statusBadge}
                      />
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-7">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {project.clientType[lang]}
                          </span>
                          <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
                            {project.period}
                          </span>
                        </div>

                        <h3 className="mt-2 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                          {project.title[lang]}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {project.summary[lang]}
                        </p>

                        <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2 text-xs font-semibold text-emerald-800 dark:border-emerald-500/20 dark:bg-emerald-500/[0.08] dark:text-emerald-300">
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{project.focusHighlight[lang]}</span>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/70 pt-4 dark:border-white/[0.07]">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-white/[0.06] dark:text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 transition-colors group-hover:text-emerald-700 dark:text-slate-300 dark:group-hover:text-emerald-400">
                          <span>{lang === 'en' ? 'Read details' : 'Lihat detail'}</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        <hr className="my-12 border-slate-200/80 sm:my-20 dark:border-white/[0.07]" />

        {/* HOW I WORK (COMPLETE BUG REPORT + AI INITIATIVE) */}
        <section id="craft" className="scroll-mt-24 sm:scroll-mt-28">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              {UI_COPY.sections.craftTag[lang]}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {UI_COPY.sections.craftTitle[lang]}
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-400">
              {UI_COPY.sections.craftSubtitle[lang]}
            </p>
          </Reveal>

          <Reveal delay={90} className="mt-8">
            <LazySection minHeightClass="min-h-[340px]">
              <QAArtifactsShowcase lang={lang} />
            </LazySection>
          </Reveal>
        </section>

        <hr className="my-12 border-slate-200/80 sm:my-20 dark:border-white/[0.07]" />

        {/* SKILLS & TOOLS */}
        <section id="skills" className="scroll-mt-24 sm:scroll-mt-28">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              {UI_COPY.sections.skillsTag[lang]}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {UI_COPY.sections.skillsTitle[lang]}
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {SKILL_GROUPS.map((group, idx) => (
              <Reveal key={group.id} delay={idx * 70}>
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-emerald-200/80 bg-emerald-50 transition-transform duration-300 group-hover:scale-105 dark:border-emerald-500/25 dark:bg-emerald-500/10">
                      <SkillIcon name={group.icon} />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {group.title[lang]}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {group.subtitle[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-xl border border-slate-200/90 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-white hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </section>

        <hr className="my-12 border-slate-200/80 sm:my-20 dark:border-white/[0.07]" />

        {/* OPEN EDITORIAL EXPERIENCE TIMELINE WITH BRAND LOGOS */}
        <section id="experience" className="scroll-mt-24 sm:scroll-mt-28">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              {UI_COPY.sections.expTag[lang]}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {UI_COPY.sections.expTitle[lang]}
            </h2>
          </Reveal>

          <div className="relative mt-8 space-y-9 before:absolute before:bottom-3 before:left-[23px] before:top-4 before:w-px before:bg-slate-200 sm:mt-10 sm:space-y-12 dark:before:bg-white/10">
            {EXPERIENCES.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 80}>
                <div className="relative pl-16">
                  <div className="absolute left-0 top-0.5 transition-transform duration-300 hover:scale-105">
                    <CompanyLogo id={exp.id} />
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                        {exp.company}
                        <span className="font-normal text-slate-400"> · {exp.employmentType}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                        {exp.period}
                      </span>
                      <span className="block text-xs text-slate-400 dark:text-slate-500">
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                    {exp.highlights[lang].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-white/[0.06] dark:text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Compact Education & Certifications */}
          <Reveal delay={100} className="mt-12 sm:mt-16">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              {UI_COPY.sections.eduTag[lang]}
            </p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {UI_COPY.sections.eduTitle[lang]}
            </h3>

            <div className="mt-6 grid gap-5 md:grid-cols-12">
              <SpotlightCard className="p-6 md:col-span-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {EDUCATION.period} · GPA {EDUCATION.gpa}
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {EDUCATION.university}
                    </h4>
                  </div>
                </div>
                <p className="mt-3 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  {EDUCATION.degree[lang]}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {EDUCATION.highlight[lang]}
                </p>
              </SpotlightCard>

              <SpotlightCard className="p-6 md:col-span-7">
                <div className="flex items-center gap-2.5">
                  <Award className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {lang === 'en' ? 'Certifications & Training' : 'Sertifikasi & Pelatihan'}
                  </h4>
                </div>
                <div className="mt-4 divide-y divide-slate-200/70 dark:divide-white/[0.06]">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {cert.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {cert.issuer} · {cert.date}
                        </div>
                      </div>
                      {cert.url && (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Verify ${cert.title}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-emerald-300"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </div>

            {/* Compact Community, Teaching & Leadership */}
            <SpotlightCard lift={false} className="mt-5 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Users className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {lang === 'en'
                      ? 'Community, Teaching & Leadership'
                      : 'Komunitas, Mengajar & Organisasi'}
                  </h4>
                </div>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {lang === 'en'
                    ? 'Communication & teamwork beyond QA'
                    : 'Komunikasi & kolaborasi di luar QA'}
                </span>
              </div>

              <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {COMMUNITY_ACTIVITIES.map((act) => (
                  <div
                    key={`${act.organization}-${act.period}`}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:bg-white hover:shadow-sm dark:border-white/[0.06] dark:bg-white/[0.02] dark:hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                        {act.category[lang]}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                        {act.period}
                      </span>
                    </div>
                    <h5 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                      {act.role[lang]}
                    </h5>
                    <p className="mt-0.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {act.organization}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {act.summary[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        </section>

        <hr className="my-12 border-slate-200/80 sm:my-20 dark:border-white/[0.07]" />

        {/* OPEN EDITORIAL CONTACT SECTION */}
        <section id="contact" className="relative scroll-mt-24 py-4 text-center sm:scroll-mt-28 sm:py-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
              {UI_COPY.sections.contactTag[lang]}
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {UI_COPY.sections.contactTitle[lang]}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 dark:text-slate-400">
              {UI_COPY.sections.contactSubtitle[lang]}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-slate-900/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-lg dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:border-emerald-400/40"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>{lang === 'en' ? 'Copied!' : 'Tersalin!'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{lang === 'en' ? 'Copy Email' : 'Salin Email'}</span>
                  </>
                )}
              </button>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-900 hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      {/* Clean, Transparent Footer */}
      <footer className="relative z-10 border-t border-slate-200/80 bg-slate-50/70 py-8 dark:border-white/[0.07] dark:bg-transparent">
        <div className="mx-auto max-w-5xl px-5 text-xs text-slate-500 sm:px-6 dark:text-slate-400">
          <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <p>
              © 2027{' '}
              <strong className="font-bold text-slate-900 dark:text-white">
                {PROFILE.fullName}
              </strong>
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              {lang === 'en'
                ? 'Built with React, TypeScript & Tailwind CSS · Crafted with AI-assisted workflow'
                : 'Dibangun dengan React, TypeScript & Tailwind CSS · Dibuat dengan alur kerja AI'}
            </p>
          </div>

          <div className="mt-4 border-t border-slate-200/70 pt-4 text-center text-[11px] leading-relaxed text-slate-400 sm:text-left dark:border-white/[0.06] dark:text-slate-500">
            {lang === 'en'
              ? 'All company names, product names, and logos are trademarks™ or registered® trademarks of their respective holders. Use of them is solely to represent past work experience and does not imply any affiliation with or endorsement by them.'
              : 'Seluruh nama perusahaan, nama produk, dan logo merupakan merek dagang™ atau merek dagang terdaftar® milik pemegangnya masing-masing. Penggunaannya semata-mata untuk menunjukkan riwayat pengalaman kerja dan tidak menyiratkan afiliasi maupun dukungan dari pihak terkait.'}
          </div>
        </div>
      </footer>

      {/* On-demand Case Study Detail Modal (loaded only when a project is clicked) */}
      {selectedProject && (
        <Suspense fallback={null}>
          <CaseStudyModal
            project={selectedProject}
            lang={lang}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
