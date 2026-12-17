import type { ReactNode } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import type { CaseStudy } from '../data/portfolio';
import {
  AccLogo,
  AiWorkflowLogo,
  BerijalanLogo,
  DuniaGamesLogo,
  TemanBumilLogo,
  TemanDiabetesLogo,
} from './BrandLogos';

interface CaseStudyBannerProps {
  category: CaseStudy['category'];
  statusBadge: string;
}

interface BannerConfig {
  gradient: string;
  badgeStyle: string;
  isAi?: boolean;
  logos: ReactNode;
  title: string;
  subtitle: string;
  subtitleStyle?: string;
  footer: string;
}

const BANNER_CONFIG: Record<CaseStudy['category'], BannerConfig> = {
  'dunia-games': {
    gradient:
      'from-indigo-50/90 via-slate-50 to-blue-50/60 dark:from-indigo-950/35 dark:via-[#111827] dark:to-[#0d1822]',
    badgeStyle:
      'border-slate-200/80 text-slate-700 dark:border-white/10 dark:text-slate-200',
    logos: <DuniaGamesLogo className="h-11 w-11" />,
    title: 'Dunia Games',
    subtitle: 'Telkomsel · Web & Mobile App',
    footer: 'Gaming News & Top-Up Platform',
  },
  healthtech: {
    gradient:
      'from-purple-50/70 via-slate-50 to-rose-50/60 dark:from-purple-950/25 dark:via-[#111827] dark:to-rose-950/25',
    badgeStyle:
      'border-slate-200/80 text-slate-700 dark:border-white/10 dark:text-slate-200',
    logos: (
      <div className="flex items-center gap-2">
        <TemanBumilLogo className="h-11 w-11" />
        <TemanDiabetesLogo className="h-11 w-11" />
      </div>
    ),
    title: 'Teman Bumil & Diabetes',
    subtitle: 'PT Global Urban Esensial',
    footer: 'Healthcare Mobile Applications',
  },
  fintech: {
    gradient:
      'from-sky-50/80 via-slate-50 to-emerald-50/50 dark:from-sky-950/30 dark:via-[#111827] dark:to-[#0f172a]',
    badgeStyle:
      'border-slate-200/80 text-slate-700 dark:border-white/10 dark:text-slate-200',
    logos: (
      <div className="flex items-center gap-2">
        <AccLogo className="h-11 w-11" />
        <BerijalanLogo className="h-11 w-11" />
      </div>
    ),
    title: 'ACC · Berijalan',
    subtitle: 'Astra Credit Companies',
    footer: 'Financial Services Platform',
  },
  'ai-workflow': {
    gradient:
      'from-emerald-50/90 via-teal-50/50 to-slate-50 dark:from-emerald-950/35 dark:via-[#111827] dark:to-[#0c1a22]',
    badgeStyle:
      'border-emerald-200 text-emerald-700 dark:border-emerald-500/25 dark:text-emerald-300',
    isAi: true,
    logos: <AiWorkflowLogo className="h-11 w-11" />,
    title: 'n8n + Gemini → Jira',
    subtitle: 'AI-Assisted Test Case Drafting',
    subtitleStyle: 'text-emerald-700 dark:text-emerald-400',
    footer: 'Proactive QA Productivity Initiative',
  },
};

/**
 * CaseStudyBanner
 * ---------------
 * Data-driven project visual header with uniform logo framing and aspect ratio.
 */
export function CaseStudyBanner({ category, statusBadge }: CaseStudyBannerProps) {
  const cfg = BANNER_CONFIG[category];

  return (
    <div
      className={`relative flex h-40 w-full flex-col justify-between overflow-hidden border-b border-slate-200/80 bg-gradient-to-br p-4 sm:h-44 sm:p-5 md:h-full md:min-h-[215px] md:border-b-0 md:border-r dark:border-white/[0.07] ${cfg.gradient}`}
    >
      <div className="relative z-10">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border bg-white/90 px-3 py-1 text-xs font-semibold shadow-xs backdrop-blur-sm dark:bg-slate-900/75 ${cfg.badgeStyle}`}
        >
          {cfg.isAi ? (
            <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          )}
          {statusBadge}
        </span>
      </div>

      <div className="relative z-10 my-auto py-2 transition-transform duration-500 group-hover:scale-[1.03]">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-md shadow-slate-900/[0.05] sm:p-4 dark:border-white/10 dark:bg-slate-900/90">
          {cfg.logos}
          <div className="min-w-0">
            <div className="truncate text-sm font-bold text-slate-900 dark:text-white">
              {cfg.title}
            </div>
            <div
              className={`mt-0.5 truncate text-xs font-medium ${
                cfg.subtitleStyle ?? 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {cfg.subtitle}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 text-xs font-medium text-slate-500 dark:text-slate-400">
        {cfg.footer}
      </div>
    </div>
  );
}
