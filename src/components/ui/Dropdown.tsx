import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface DropdownItem {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  danger?: boolean;
  disabled?: boolean;
  /** Separator line above the item. */
  divider?: boolean;
  /** Render only the separator line. */
  separatorOnly?: boolean;
}

interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  align?: 'left' | 'right';
  width?: string;
  label?: string;
  header?: ReactNode;
  className?: string;
}

export function Dropdown({ trigger, items, align = 'right', width = 'min-w-52', label, header, className }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const actionable = items.filter((item) => !item.separatorOnly && !item.disabled);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    return () => document.removeEventListener('mousedown', onPointer);
  }, [open]);

  useEffect(() => {
    if (open) setActive(-1);
  }, [open]);

  const choose = (item: DropdownItem) => {
    if (item.disabled) return;
    item.onClick?.();
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!open) {
      if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        setOpen(true);
      }
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => (i + 1) % actionable.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => (i <= 0 ? actionable.length - 1 : i - 1));
    } else if (event.key === 'Enter' && active >= 0) {
      event.preventDefault();
      choose(actionable[active]);
    }
  };

  let actionIndex = -1;

  return (
    <div ref={rootRef} className={cn('relative', className)} onKeyDown={onKeyDown}>
      <div
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 rounded-lg"
      >
        {trigger}
      </div>

      {open && (
        <div
          ref={menuRef}
          role="menu"
          className={cn(
            'absolute z-50 mt-2 animate-fade-in overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-card-hover dark:border-slate-700 dark:bg-slate-900',
            width,
            align === 'right' ? 'right-0' : 'left-0',
          )}
        >
          {header && <div className="border-b border-slate-100 px-3 pb-2.5 pt-2 dark:border-slate-800">{header}</div>}
          {label && <p className="px-3 pb-1.5 pt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</p>}
          {items.map((item, index) => {
            if (item.separatorOnly) return <div key={index} className="my-1.5 border-t border-slate-100 dark:border-slate-800" />;
            actionIndex += 1;
            const isActive = actionIndex === active;
            return (
              <div key={index}>
                {item.divider && <div className="my-1.5 border-t border-slate-100 dark:border-slate-800" />}
                <button
                  role="menuitem"
                  type="button"
                  disabled={item.disabled}
                  onMouseEnter={() => setActive(actionable.indexOf(item))}
                  onClick={() => choose(item)}
                  className={cn(
                    'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors',
                    item.disabled && 'cursor-not-allowed opacity-40',
                    !item.disabled && item.danger && (isActive ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300' : 'text-rose-600 dark:text-rose-400'),
                    !item.disabled && !item.danger && (isActive ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-300' : 'text-slate-600 dark:text-slate-300'),
                  )}
                >
                  {item.icon && <span className="flex h-4 w-4 items-center justify-center text-slate-400">{item.icon}</span>}
                  <span className="flex-1">{item.label}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
