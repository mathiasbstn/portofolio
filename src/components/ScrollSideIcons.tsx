import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Check } from 'lucide-react';

/**
 * ScrollSideIcons
 * ---------------
 * Clean editorial scroll companions for wide desktop screens (`xl:` >= 1280px):
 * - Left gutter: Minimal vertical scroll-progress rail (`0% -> 100%`) with
 *   a subtle completion check at the bottom.
 * - Right bottom: Sleek Back-to-Top button that fades in smoothly on scroll.
 */
export function ScrollSideIcons() {
  const fillRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      if (fillRef.current) {
        fillRef.current.style.height = `${(p * 100).toFixed(1)}%`;
      }
      if (labelRef.current) {
        labelRef.current.textContent = `${Math.round(p * 100)}%`;
      }

      setShowTopBtn(window.scrollY > 360);
      setIsComplete(p >= 0.98);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* LEFT GUTTER: Minimal Editorial Scroll Progress Rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex 2xl:left-10"
      >
        <div className="relative h-36 w-[2px] overflow-hidden rounded-full bg-slate-200/90 dark:bg-white/10">
          <div
            ref={fillRef}
            className="w-full rounded-full bg-gradient-to-b from-emerald-500 to-teal-400 transition-[height] duration-75"
            style={{ height: '0%' }}
          />
        </div>

        <div className="flex h-6 w-8 items-center justify-center">
          {isComplete ? (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Check className="h-3 w-3" strokeWidth={2.5} />
            </span>
          ) : (
            <span
              ref={labelRef}
              className="text-[10px] font-semibold tabular-nums text-slate-400 dark:text-slate-500"
            >
              0%
            </span>
          )}
        </div>
      </div>

      {/* RIGHT BOTTOM: Sleek Back-to-Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-8 right-6 z-30 hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-600 shadow-md shadow-slate-900/[0.06] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-600 hover:shadow-lg xl:inline-flex 2xl:right-10 dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300 ${
          showTopBtn
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </>
  );
}
