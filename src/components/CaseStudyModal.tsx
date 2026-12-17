import { useEffect } from 'react';
import { CheckCircle2, Sparkles, X } from 'lucide-react';
import type { CaseStudy, Language } from '../data/portfolio';

interface CaseStudyModalProps {
  project: CaseStudy | null;
  lang: Language;
  onClose: () => void;
}

export function CaseStudyModal({ project, lang, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
    >
      <div
        className="animate-modal relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-white/10 dark:bg-[#111827]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 cursor-pointer rounded-xl p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="pr-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30">
              {project.statusBadge}
            </span>
            <span className="font-medium text-slate-500 dark:text-slate-400">
              {project.clientType[lang]} · {project.period}
            </span>
          </div>

          <h3
            id="case-study-modal-title"
            className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl dark:text-white"
          >
            {project.title[lang]}
          </h3>
        </div>

        {/* Focus Highlight */}
        <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3 text-sm font-semibold text-emerald-800 dark:border-emerald-500/25 dark:bg-emerald-500/[0.08] dark:text-emerald-300">
          <Sparkles className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>{project.focusHighlight[lang]}</span>
        </div>

        {/* Body */}
        <div className="mt-6 space-y-6 text-sm leading-relaxed">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Overview' : 'Ringkasan'}
            </h4>
            <p className="mt-2 text-slate-700 dark:text-slate-300">{project.details.context[lang]}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'What I Did' : 'Peran & Pekerjaan'}
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.details.approach[lang].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'Key Highlights' : 'Poin Utama'}
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.details.highlights[lang].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tags */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-5 dark:border-white/[0.08]">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-white/[0.06] dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
