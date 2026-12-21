'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

/** Static frosted-glass panel — backdrop blur + translucent background over the aurora/page. */
export function GlassPanel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mk-glass rounded-2xl border border-border/70', className)}>{children}</div>;
}

/**
 * Sticky header that stays transparent at the top of the page and turns into a glass
 * pill (blurred, bordered, shadowed) once the user scrolls past `solidAfter` pixels.
 */
export function StickyGlassHeader({ children, solidAfter = 24, className }: { children: React.ReactNode; solidAfter?: number; className?: string }) {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > solidAfter);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [solidAfter]);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 md:pt-4">
      <div className={cn('mx-auto flex items-center h-14 rounded-2xl border transition-all', solid ? 'mk-glass border-border/70 shadow-md' : 'border-transparent', className)}>
        {children}
      </div>
    </header>
  );
}
