import { Star } from 'lucide-react';
import { formatNumber } from '@/lib/utils';

export function Rating({ value, count, size = 'sm' }: { value: number; count?: number; size?: 'sm' | 'md' }) {
  const star = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <span className="inline-flex items-center gap-1.5 text-xs">
      <span className="flex items-center gap-0.5 text-amber-500">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} className={`${star} ${i < Math.round(value) ? 'fill-current' : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700'}`} />
        ))}
      </span>
      <span className="font-semibold text-slate-700 dark:text-slate-200">{value.toFixed(1)}</span>
      {count !== undefined && <span className="text-slate-400">({formatNumber(count)})</span>}
    </span>
  );
}
