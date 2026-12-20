import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface TabItem { id: string; label: string; icon?: ReactNode; count?: number }

export function Tabs({ items, active, onChange, className }: { items: TabItem[]; active: string; onChange: (id: string) => void; className?: string }) {
  return (
    <div className={cn('flex gap-1 overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800', className)}>
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onChange(item.id)}
          className={cn(
            'relative flex shrink-0 items-center gap-2 px-4 py-3 text-sm font-medium transition',
            active === item.id
              ? 'text-brand-600 dark:text-brand-400'
              : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200',
          )}
        >
          {item.icon}
          {item.label}
          {item.count !== undefined && (
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] dark:bg-slate-800">{item.count}</span>
          )}
          {active === item.id && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand-600 dark:bg-brand-400" />}
        </button>
      ))}
    </div>
  );
}
