import { cn } from '@/lib/utils';

/** Asymmetric feature grid ("bento" layout) — give each `BentoCard` a `span` for its size. */
export function BentoGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[minmax(140px,auto)]', className)}>{children}</div>;
}

const SPANS = {
  sm: 'md:col-span-1 md:row-span-1',
  md: 'md:col-span-2 md:row-span-1',
  lg: 'md:col-span-2 md:row-span-2',
  wide: 'md:col-span-4 md:row-span-1',
} as const;

export function BentoCard({
  children,
  span = 'sm',
  className,
}: {
  children: React.ReactNode;
  span?: keyof typeof SPANS;
  className?: string;
}) {
  return (
    <div className={cn('rounded-2xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-shadow', SPANS[span], className)}>
      {children}
    </div>
  );
}
