import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { AlertCircle, CheckCircle2, Info, X, AlertTriangle } from '@/components/icons';
import type { Notification } from '@/types';

interface ToastApi {
  success: (title: string, message?: string) => void;
  error: (title: string, message?: string) => void;
  info: (title: string, message?: string) => void;
  warning: (title: string, message?: string) => void;
}

interface NotificationContextValue extends ToastApi {
  notifications: Notification[];
  notify: (type: Notification['type'], title: string, message?: string) => void;
  dismiss: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);

const icon = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
};

const styles: Record<Notification['type'], { card: string; accent: string; icon: string }> = {
  success: { card: 'border-slate-200 dark:border-slate-700', accent: 'bg-emerald-500', icon: 'text-emerald-600 dark:text-emerald-400' },
  error: { card: 'border-slate-200 dark:border-slate-700', accent: 'bg-rose-500', icon: 'text-rose-600 dark:text-rose-400' },
  info: { card: 'border-slate-200 dark:border-slate-700', accent: 'bg-brand-500', icon: 'text-brand-600 dark:text-brand-400' },
  warning: { card: 'border-slate-200 dark:border-slate-700', accent: 'bg-amber-500', icon: 'text-amber-600 dark:text-amber-400' },
};

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const dismiss = useCallback((id: string) => {
    setNotifications((current) => current.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback((type: Notification['type'], title: string, message?: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setNotifications((current) => [...current, { id, type, title, message }]);
    window.setTimeout(() => dismiss(id), 4500);
  }, [dismiss]);

  const toast = useMemo<ToastApi>(() => ({
    success: (title, message) => notify('success', title, message),
    error: (title, message) => notify('error', title, message),
    info: (title, message) => notify('info', title, message),
    warning: (title, message) => notify('warning', title, message),
  }), [notify]);

  const value = useMemo<NotificationContextValue>(() => ({
    notifications,
    notify,
    dismiss,
    toast,
    ...toast,
  }), [notifications, notify, dismiss, toast]);

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed bottom-5 right-5 z-[100] flex w-[calc(100%-2.5rem)] max-w-sm flex-col gap-3">
        {notifications.map((item) => {
          const Icon = icon[item.type];
          const style = styles[item.type];
          return (
            <div
              key={item.id}
              role="status"
              className={`pointer-events-auto relative flex animate-slide-in items-start gap-3 overflow-hidden rounded-xl border bg-white p-4 pl-5 shadow-modal dark:bg-slate-900 ${style.card}`}
            >
              <span className={`absolute inset-y-0 left-0 w-1 ${style.accent}`} />
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${style.icon}`} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
                {item.message && <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{item.message}</p>}
              </div>
              <button
                onClick={() => dismiss(item.id)}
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
