'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

/** Fires once when the element first enters the viewport (by default, 60px before it's fully visible). */
export function useInView<T extends HTMLElement>(rootMargin = '-60px') {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}

/** Fades + slides a section into place the first time it scrolls into view. */
export function ScrollReveal({
  children,
  className,
  delayMs = 0,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  y?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();
  const shown = inView || reduced; // reduced motion: show immediately, no slide

  return (
    <div
      ref={ref}
      className={cn('transition-all duration-500 ease-out', shown ? 'opacity-100 translate-y-0' : 'opacity-0', className)}
      style={{ transitionDelay: reduced ? undefined : `${delayMs}ms`, transform: shown ? undefined : `translateY(${y}px)` }}
    >
      {children}
    </div>
  );
}

/** Reveals its children one after another (staggered) as soon as the group scrolls into view. */
export function StaggerGroup({ children, className, staggerMs = 80 }: { children: React.ReactNode[]; className?: string; staggerMs?: number }) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <ScrollReveal key={i} delayMs={i * staggerMs}>
          {child}
        </ScrollReveal>
      ))}
    </div>
  );
}
