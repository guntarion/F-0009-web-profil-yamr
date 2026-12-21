import { cn } from '@/lib/utils';

/**
 * Infinite horizontal scroll of `items` (logos, testimonials, tag pills) — pauses on hover.
 * Renders the item list twice, back to back, and animates the wrapper by exactly -50%
 * so the loop is seamless.
 */
export function Marquee<T>({
  items,
  renderItem,
  className,
  itemClassName,
}: {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  className?: string;
  itemClassName?: string;
}) {
  return (
    <div className={cn('relative overflow-hidden mk-no-scrollbar [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]', className)}>
      <div className="flex w-max mk-marquee-track">
        {[...items, ...items].map((item, i) => (
          <div key={i} className={cn('shrink-0', itemClassName)}>
            {renderItem(item, i % items.length)}
          </div>
        ))}
      </div>
    </div>
  );
}
