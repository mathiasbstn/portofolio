import { useState } from 'react';
import {
  Bug,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  Paperclip,
  Image as ImageIcon,
  Video,
  FileText,
  Zap,
  RefreshCw,
  GitMerge,
  Ticket,
} from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import type { Language } from '../data/portfolio';

type ArtifactTab = 'methodology' | 'bug-report' | 'ai-workflow';

interface QAArtifactsShowcaseProps {
  lang: Language;
}

/**
 * QAArtifactsShowcase
 * -------------------
 * Showcases Mathias's real end-to-end QA maturity:
 * 1. QA Methodologies & Release Lifecycle (Agile 10-day Dev, Mini Sprint 5-day Ops, Waterfall, Jira Ticketing)
 * 2. Complete Jira-style Bug Report Format
 * 3. AI-Assisted QA Initiative (n8n + Gemini -> Jira)
 */
export function QAArtifactsShowcase({ lang }: QAArtifactsShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ArtifactTab>('methodology');

  const tabs: { id: ArtifactTab; label: { en: string; id: string }; icon: typeof Layers }[] = [
    { id: 'methodology', label: { en: 'QA Methodologies & SDLC', id: 'Metodologi & Alur QA' }, icon: Layers },
    { id: 'bug-report', label: { en: 'Bug Report Format', id: 'Format Bug Report' }, icon: Bug },
    { id: 'ai-workflow', label: { en: 'AI Initiative (n8n + Gemini)', id: 'Inisiatif AI (n8n + Gemini)' }, icon: Sparkles },
  ];

  const lifecycleSteps =
    lang === 'en'
      ? [
          'Grooming & Sprint Planning',
          'Test Case & SIT',
          'Support UAT & FUT',
          'Security / Pentest Support',
          'Deployment',
          'Transfer Knowledge to Ops',
        ]
      : [
          'Grooming & Sprint Planning',
          'Test Case & SIT',
          'Support UAT & FUT',
          'Support Security / Pentest',
          'Deployment',
          'Transfer Knowledge ke Ops',
        ];

  return (
    <SpotlightCard lift={false} className="p-0">
      {/* Tab Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-slate-50/60 px-5 py-3.5 sm:px-6 dark:border-white/[0.08] dark:bg-white/[0.02]">
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-emerald-700 shadow-sm ring-1 ring-slate-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/30'
                    : 'text-slate-600 hover:bg-white/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-slate-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label[lang]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div key={activeTab} className="animate-panel p-6 sm:p-7">
        {activeTab === 'methodology' && (
          <div className="space-y-6">
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {lang === 'en'
                ? 'Adaptable across both fast-paced Agile/Ops cycles and structured Waterfall releases — always maintaining disciplined bug tracking via Jira.'
                : 'Terbiasa beradaptasi di ritme cepat Agile/Ops maupun alur terstruktur Waterfall — dengan pencatatan setiap temuan bug yang rapi melalui tiket Jira.'}
            </p>

            {/* 3 Delivery Models */}
            <div className="grid gap-4 md:grid-cols-3">
              {/* 1. Agile 10-Day Feature Dev */}
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:shadow-md dark:border-white/[0.06] dark:bg-white/[0.02]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-100/80 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <RefreshCw className="h-3 w-3" />
                    Agile · 10 Days
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">Feature Dev</span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  {lang === 'en' ? 'Major Feature Development' : 'Development Fitur Besar'}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'en'
                    ? 'Involved early from Grooming & Sprint Planning through Test Case design, SIT with devs, UAT/FUT & Security/Pentest support, Deployment, and Knowledge Transfer to Ops.'
                    : 'Terlibat sejak awal di Grooming & Sprint Planning, pembuatan Test Case, SIT bersama dev, support UAT (Telkomsel), FUT & Security/Pentest, Deployment, hingga Transfer Knowledge ke tim Ops.'}
                </p>
              </div>

              {/* 2. Mini Sprint 5-Day Ops */}
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:shadow-md dark:border-white/[0.06] dark:bg-white/[0.02]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-100/80 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                    <Zap className="h-3 w-3" />
                    Mini Sprint · 5 Days
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">Ops QA</span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  {lang === 'en' ? 'Operations & Rapid Fixes' : 'Operasional & Perbaikan Cepat'}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'en'
                    ? 'Fast 5-day cycles collaborating closely with PM, devs, and client reports to resolve production bugs and verify quick business updates (e.g., banner uploads & minor enhancements).'
                    : 'Siklus cepat 5 hari kerja bersama PM dan developer untuk menangani bug laporan klien serta update cepat dari bisnis (seperti perubahan upload banner dan fitur minor).'}
                </p>
              </div>

              {/* 3. Waterfall */}
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:shadow-md dark:border-white/[0.06] dark:bg-white/[0.02]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-sky-100/80 px-2.5 py-1 text-[11px] font-bold text-sky-800 dark:bg-sky-500/15 dark:text-sky-300">
                    <GitMerge className="h-3 w-3" />
                    Waterfall
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">Sequential</span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  {lang === 'en' ? 'Structured Sequential Releases' : 'Rilis Terstruktur Berurutan'}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {lang === 'en'
                    ? 'Applied in Teman Bumil, Teman Diabetes, and current Dunia Games phase: waiting for development completion, running thorough test execution, formal ticketing, and release sign-off.'
                    : 'Diterapkan pada Teman Bumil, Teman Diabetes, dan fase Dunia Games terbaru: menunggu tahap development selesai, eksekusi testing menyeluruh, pembuatan tiket terstruktur, hingga sign-off.'}
                </p>
              </div>
            </div>

            {/* End-to-End Release Flow Strip */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {lang === 'en'
                  ? 'End-to-End Enterprise QA Lifecycle'
                  : 'Alur Lengkap QA dari Perencanaan hingga Handover'}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {lifecycleSteps.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      {step}
                    </span>
                    {idx < lifecycleSteps.length - 1 && (
                      <ArrowRight className="hidden h-3.5 w-3.5 text-slate-400 sm:block" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Consistent Jira Ticketing Callout */}
            <div className="flex items-start gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/60 px-4 py-3 text-xs leading-relaxed text-emerald-900 dark:border-emerald-500/20 dark:bg-emerald-500/[0.07] dark:text-emerald-200">
              <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>
                {lang === 'en'
                  ? 'Across every methodology and company, every defect is documented cleanly as a Jira ticket with clear steps, severity, and visual evidence until verified resolved.'
                  : 'Di setiap metodologi dan perusahaan, setiap temuan bug selalu didokumentasikan rapi dalam bentuk tiket Jira lengkap dengan langkah reproduksi, severity, dan bukti hingga terverifikasi selesai.'}
              </span>
            </div>
          </div>
        )}

        {activeTab === 'bug-report' && (
          <div className="space-y-5">
            {/* Ticket Header */}
            <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 dark:border-amber-500/25 dark:bg-amber-500/[0.07]">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
                    <span>Ticket #DG-142</span>
                    <span>·</span>
                    <span>Jira Bug Report</span>
                  </div>
                  <h3 className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                    [Top-Up Flow] Selected nominal resets when switching payment method on Mobile Web
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-lg bg-rose-100 px-2.5 py-1 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
                  Severity: High
                </span>
                <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                  Priority: P1
                </span>
              </div>
            </div>

            {/* Ticket Metadata Row */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: 'Environment', value: 'Mobile Web · Android 14' },
                { label: lang === 'en' ? 'Build / Version' : 'Versi Build', value: 'Staging v3.8.2' },
                {
                  label: lang === 'en' ? 'Reproducibility' : 'Tingkat Repro',
                  value: lang === 'en' ? 'Always (3/3)' : 'Selalu (3/3)',
                },
                { label: 'Status', value: 'Open · Ready for Dev' },
              ].map((meta) => (
                <div
                  key={meta.label}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]"
                >
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {meta.label}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {meta.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Precondition & Steps to Reproduce */}
            <div className="grid gap-4 text-sm sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 dark:border-white/[0.06] dark:bg-white/[0.02]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'Precondition' : 'Precondition (Kondisi Awal)'}
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>
                      {lang === 'en'
                        ? 'User is logged in on Mobile Web (Chrome) with a stable connection.'
                        : 'User sudah login di Mobile Web (Chrome) dengan koneksi stabil.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>
                      {lang === 'en'
                        ? 'User has a valid Game User ID ready on the Top-Up page.'
                        : 'User berada di halaman Top-Up dengan Game User ID yang valid.'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 dark:border-white/[0.06] dark:bg-white/[0.02]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'en' ? 'Steps to Reproduce (How to Replicate)' : 'Langkah Reproduksi (How to Replicate)'}
                </h4>
                <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <li>
                    {lang === 'en'
                      ? 'Open any game top-up page and enter a valid User ID.'
                      : 'Buka halaman top-up game dan masukkan User ID yang valid.'}
                  </li>
                  <li>
                    {lang === 'en'
                      ? 'Choose a top-up nominal and select the first payment method.'
                      : 'Pilih nominal top-up lalu pilih metode pembayaran pertama.'}
                  </li>
                  <li>
                    {lang === 'en'
                      ? 'Switch to another payment method before tapping Buy.'
                      : 'Ganti ke metode pembayaran lain sebelum menekan tombol Beli.'}
                  </li>
                </ol>
              </div>
            </div>

            {/* Expected vs Actual */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/50 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/[0.06]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {lang === 'en' ? 'Expected Result' : 'Expected Result (Seharusnya)'}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {lang === 'en'
                    ? 'The selected top-up nominal remains preserved and the total payment summary updates smoothly.'
                    : 'Nominal top-up yang dipilih tetap tersimpan dan ringkasan total harga langsung menyesuaikan.'}
                </p>
              </div>

              <div className="rounded-2xl border border-rose-200/80 bg-rose-50/50 p-4 dark:border-rose-500/20 dark:bg-rose-500/[0.06]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                  {lang === 'en' ? 'Actual Result' : 'Actual Result (Kenyataan)'}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {lang === 'en'
                    ? 'The nominal selection resets to empty, forcing the user to pick the item again before checkout.'
                    : 'Pilihan nominal ter-reset menjadi kosong sehingga user harus memilih ulang item sebelum checkout.'}
                </p>
              </div>
            </div>

            {/* Attachments / Evidence */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 dark:border-white/[0.06] dark:bg-white/[0.02]">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <Paperclip className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {lang === 'en'
                    ? 'Attachments & Evidence (Always included when available):'
                    : 'Lampiran & Bukti (Selalu disertakan jika ada):'}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium dark:border-white/10 dark:bg-white/[0.04]">
                  <ImageIcon className="h-3.5 w-3.5 text-emerald-600" />
                  screenshot-reset.png
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium dark:border-white/10 dark:bg-white/[0.04]">
                  <Video className="h-3.5 w-3.5 text-emerald-600" />
                  repro-video.mp4
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium dark:border-white/10 dark:bg-white/[0.04]">
                  <FileText className="h-3.5 w-3.5 text-emerald-600" />
                  notes-env.txt
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ai-workflow' && (
          <div className="space-y-5">
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {lang === 'en'
                ? 'I use AI openly to reduce repetitive test documentation work — so more time goes into real bug discovery and release quality.'
                : 'Saya memakai AI secara terbuka untuk memangkas pekerjaan dokumentasi yang berulang — sehingga lebih banyak waktu fokus mencari bug nyata dan menjaga kualitas rilis.'}
            </p>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  step: 'Step 01',
                  title: lang === 'en' ? 'Feature Requirement' : 'Requirement Fitur',
                  desc:
                    lang === 'en'
                      ? 'Input user stories or acceptance criteria into an n8n workflow connected to Gemini.'
                      : 'Memasukkan user story atau requirement ke workflow n8n yang terhubung dengan Gemini.',
                  badge: 'n8n + Gemini',
                },
                {
                  step: 'Step 02',
                  title: lang === 'en' ? 'Fast Test Case Draft' : 'Draft Test Case Cepat',
                  desc:
                    lang === 'en'
                      ? 'Generates structured positive and negative test cases ready to organize in Jira or Qase.'
                      : 'Menghasilkan draf test case positif & negatif yang rapi dan siap dimasukkan ke Jira atau Qase.',
                  badge: 'Ready for Jira',
                },
                {
                  step: 'Step 03',
                  title: lang === 'en' ? 'Human QA Review' : 'Review & Validasi QA',
                  desc:
                    lang === 'en'
                      ? 'I review every scenario, remove noise, and add real product edge cases before testing.'
                      : 'Saya meninjau setiap skenario, menyaring yang kurang relevan, dan menambah edge case nyata.',
                  badge: 'Human-in-the-Loop',
                },
              ].map((item, idx) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:shadow-md dark:border-white/[0.06] dark:bg-white/[0.02]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      {item.step}
                    </span>
                    {idx < 2 && (
                      <ArrowRight className="hidden h-3.5 w-3.5 text-slate-400 md:block" />
                    )}
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-1.5 border-t border-slate-200/70 pt-3 text-xs font-medium text-slate-600 dark:border-white/[0.06] dark:text-slate-400">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item.badge}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}
