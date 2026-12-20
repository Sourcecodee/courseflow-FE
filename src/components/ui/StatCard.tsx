import type { ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight } from '@/components/icons';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  icon: ReactNode;
  trend?: number;
  trendLabel?: string;
  accent?: 'brand' | 'emerald' | 'amber' | 'sky' | 'violet';
}

const accents = {
  brand: 'bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400',
  emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400',
  amber: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400',
  sky: 'bg-sky-50 text-sky-600 dark:bg-sky-950/50 dark:text-sky-400',
  violet: 'bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400',
};

export function StatCard({ label, value, icon, trend, trendLabel, accent = 'brand' }: StatCardProps) {
  const positive = (trend ?? 0) >= 0;
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between">
        <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl', accents[accent])}>{icon}</div>
        {trend !== undefined && (
          <span className={cn('inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-xs font-medium', positive ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400' : 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400')}>
            {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{value}</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{label}</p>
      {trendLabel && <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{trendLabel}</p>}
    </div>
  );
}
