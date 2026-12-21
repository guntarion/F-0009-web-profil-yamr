import { cn } from '@/lib/utils';

type AuroraTone = 'brand' | 'brand-gold' | 'mixed';

const BLOBS: Record<AuroraTone, { className: string; style: React.CSSProperties }[]> = {
  brand: [
    { className: 'left-[8%] top-[-60px] w-[340px] h-[340px] bg-brand/40', style: {} },
    { className: 'right-[10%] top-[40px] w-[260px] h-[260px] bg-brand/25', style: { animationDelay: '-6s' } },
  ],
  'brand-gold': [
    { className: 'left-[12%] top-[-40px] w-[300px] h-[300px] bg-brand-gold/40', style: {} },
    { className: 'right-[8%] top-[60px] w-[280px] h-[280px] bg-brand-gold/25', style: { animationDelay: '-9s' } },
  ],
  mixed: [
    { className: 'left-[6%] top-[-60px] w-[340px] h-[340px] bg-brand/35', style: {} },
    { className: 'right-[8%] top-[30px] w-[300px] h-[300px] bg-brand-gold/30', style: { animationDelay: '-7s' } },
  ],
};

/**
 * Soft blurred gradient blobs drifting behind a hero section, fading to the page background.
 * Absolutely positioned — wrap it in a `relative` container that sits behind your content
 * (give the content `relative z-10`).
 */
export function AuroraBackground({ tone = 'mixed', className }: { tone?: AuroraTone; className?: string }) {
  return (
    <div className={cn('mk-aurora', className)} aria-hidden>
      {BLOBS[tone].map((blob, i) => (
        <i key={i} className={cn('animate-mk-drift', blob.className)} style={blob.style} />
      ))}
    </div>
  );
}
