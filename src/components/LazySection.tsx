import React, { Suspense, useEffect, useRef, useState } from 'react';

interface LazySectionProps {
  children: React.ReactNode;
  /** Minimum placeholder height to prevent layout shift before mounting */
  minHeightClass?: string;
  /** Distance before viewport to start loading (default 240px ahead) */
  rootMargin?: string;
}

/**
 * LazySection
 * -----------
 * Defers mounting & downloading lazy-loaded child chunks until the user
 * scrolls close to the section, keeping initial page load fast and light.
 */
export function LazySection({
  children,
  minHeightClass = 'min-h-[240px]',
  rootMargin = '240px 0px',
}: LazySectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldRender) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldRender, rootMargin]);

  const fallback = (
    <div
      aria-hidden="true"
      className={`${minHeightClass} w-full animate-pulse rounded-3xl border border-slate-200/70 bg-slate-100/70 dark:border-white/[0.06] dark:bg-white/[0.03]`}
    />
  );

  return (
    <div ref={containerRef}>
      {shouldRender ? <Suspense fallback={fallback}>{children}</Suspense> : fallback}
    </div>
  );
}
