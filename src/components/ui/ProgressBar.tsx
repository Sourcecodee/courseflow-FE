import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number;
  className?: string;
  barClassName?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: 'brand' | 'success' | 'warning';
}

const heights = { sm: 'h-1.5', md: 'h-2', lg: 'h-3' };
const colors = { brand: 'bg-brand-600', success: 'bg-emerald-500', warning: 'bg-amber-500' };

export function ProgressBar({ value, className, barClassName, showLabel, size = 'md', color = 'brand' }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className={cn('flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800', heights[size])}>
        <div
          className={cn('h-full rounded-full transition-all duration-500', colors[color], barClassName)}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && <span className="w-9 shrink-0 text-right text-xs font-medium tabular-nums text-slate-600 dark:text-slate-300">{clamped}%</span>}
    </div>
  );
}
