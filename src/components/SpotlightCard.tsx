import type { MouseEvent, ReactNode } from 'react';
import { useRef } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spotlight-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--spotlight-y', `${event.clientY - rect.top}px`);
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#0d0e16]/95 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05),0_10px_30px_-18px_rgba(0,0,0,0.85)] transition-[border-color,transform,box-shadow] duration-300 hover:border-white/[0.18] ${className}`}
    >
      <div
        aria-hidden="true"
        className="spotlight-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
