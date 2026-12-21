'use client';

import { useRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * Card with a radial glow that follows the cursor (Linear/Stripe-docs style "spotlight" effect).
 * Pure CSS — the mousemove handler only updates two custom properties, no re-render.
 */
export function SpotlightCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mk-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mk-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={cn('mk-spotlight rounded-2xl border border-border bg-card p-5 overflow-hidden', className)}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}
