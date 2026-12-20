import { formatNumber } from '@/lib/utils';

/** Numeric rating without decorative stars. */
export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span className="inline-flex items-baseline gap-1.5 text-xs">
      <span className="font-semibold text-slate-900 dark:text-white">{value.toFixed(1)}</span>
      {count !== undefined && <span className="text-slate-400">· {formatNumber(count)} reviews</span>}
    </span>
  );
}
