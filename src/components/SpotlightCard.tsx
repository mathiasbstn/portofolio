import React, { useRef } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  /** Soft refined hover spotlight RGB tuple */
  glowColor?: string;
  /** Enable subtle tactile upward lift on hover */
  lift?: boolean;
}

/**
 * SpotlightCard
 * -------------
 * Zero-rerender interactive spotlight card: tracks pointer position directly
 * via DOM style updates so hovering stays 60fps without React re-renders.
 */
export function SpotlightCard({
  children,
  className = '',
  glowColor = '16, 185, 129',
  lift = true,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const spot = spotRef.current;
    if (card && spot) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      spot.style.background = `radial-gradient(420px circle at ${x}px ${y}px, rgba(${glowColor}, 0.09), transparent 64%)`;
    }
    onMouseMove?.(e);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (spotRef.current) spotRef.current.style.opacity = '1';
    onMouseEnter?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (spotRef.current) spotRef.current.style.opacity = '0';
    onMouseLeave?.(e);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm shadow-slate-900/[0.04] transition-all duration-300 ease-out hover:border-emerald-500/35 dark:border-white/[0.08] dark:bg-[#111827]/90 dark:shadow-lg dark:shadow-black/25 dark:hover:border-emerald-400/30 ${
        lift
          ? 'hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/[0.07] dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.06]'
          : ''
      } ${className}`}
      {...props}
    >
      {/* Surface radial spotlight (updated directly without React re-renders) */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
      />

      {/* Soft top edge sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Content */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
