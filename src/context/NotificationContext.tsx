import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from '@/components/icons';
import type { Notification } from '@/types';

interface NotificationContextValue {
  notifications: Notification[];
  notify: (type: Notification['type'], title: string, message?: string) => void;
  success: (title: string, message?: string) => void;
  error: (title: string, message?: string) => void;
  dismiss: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);

const iconMap = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
};

const styleMap: Record<Notification['type'], string> = {
  success: 'border-emerald-200 bg-white dark:border-emerald-900/60 dark:bg-slate-900',
  error: 'border-rose-200 bg-white dark:border-rose-900/60 dark:bg-slate-900',
  info: 'border-brand-200 bg-white dark:border-brand-900/60 dark:bg-slate-900',
  warning: 'border-amber-200 bg-white dark:border-amber-900/60 dark:bg-slate-900',
};

const iconStyleMap: Record<Notification['type'], string> = {
  success: 'text-emerald-600 dark:text-emerald-400',
  error: 'text-rose-600 dark:text-rose-400',
  info: 'text-brand-600 dark:text-brand-400',
  warning: 'text-amber-600 dark:text-amber-400',
};

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const dismiss = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const notify = useCallback(
    (type: Notification['type'], title: string, message?: string) => {
      const id = `n-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setNotifications((prev) => [...prev, { id, type, title, message }]);
      window.setTimeout(() => dismiss(id), 4500);
    },
    [dismiss],
  );

  const value = useMemo(
    () => ({
      notifications,
      notify,
      success: (t: string, m?: string) => notify('success', t, m),
      error: (t: string, m?: string) => notify('error', t, m),
      dismiss,
    }),
    [notifications, notify, dismiss],
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex w-[calc(100%-2.5rem)] max-w-sm flex-col gap-3">
        {notifications.map((n) => {
          const Icon = iconMap[n.type];
          return (
            <div
              key={n.id}
              role="status"
              className={`pointer-events-auto flex animate-slide-in items-start gap-3 rounded-xl border p-4 shadow-modal ${styleMap[n.type]}`}
            >
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconStyleMap[n.type]}`} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{n.title}</p>
                {n.message && <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{n.message}</p>}
              </div>
              <button
                onClick={() => dismiss(n.id)}
                className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be used within NotificationProvider');
  return ctx;
}
