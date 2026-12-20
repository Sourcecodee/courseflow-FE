import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  note?: string;
  accent?: 'brand' | 'emerald' | 'amber' | 'sky' | 'violet';
}

const accents = {
  brand: 'bg-brand-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  sky: 'bg-sky-500',
  violet: 'bg-violet-500',
};

export function StatCard({ label, value, note, accent = 'brand' }: StatCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900">
      <span className={cn('absolute inset-x-0 top-0 h-0.5', accents[accent])} />
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">{label}</p>
      <p className="display-title mt-4 text-3xl leading-none text-slate-900 dark:text-slate-50">{value}</p>
      {note && <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">{note}</p>}
    </div>
  );
}
