import { cn } from '@/lib/utils';

/** Inline gradient text using the brand tokens (`brand` → `brand-gold`). */
export function GradientText({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn('mk-grad-text', className)}>{children}</span>;
}

/**
 * Filled button with a gradient background and a looping diagonal "shine" sweep.
 * Renders as `<button>` by default; pass `href` to render as an `<a>` instead.
 */
export function GradientButton({
  children,
  href,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: string; className?: string }) {
  const classes = cn(
    'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl px-5 h-11',
    'bg-gradient-to-r from-brand to-brand-deep text-white font-semibold text-sm',
    'shadow-md transition-transform hover:scale-[1.02] active:scale-[0.98]',
    className
  );
  const shine = <span aria-hidden className="pointer-events-none absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-mk-shine" />;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
        {shine}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
      {shine}
    </button>
  );
}
