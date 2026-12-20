import { AlertTriangle, RotateCcw } from '@/components/icons';
import { Button } from '@/components/ui/Button';

export function ErrorState({ message = 'Something went wrong while loading this data.', onRetry }: { message?: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-200/70 bg-rose-50/40 px-6 py-14 text-center dark:border-rose-900/50 dark:bg-rose-950/20">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="font-semibold text-slate-900 dark:text-white">Couldn't load content</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">{message}</p>
      {onRetry && <Button variant="outline" size="sm" className="mt-5" leftIcon={<RotateCcw className="h-3.5 w-3.5" />} onClick={onRetry}>Try again</Button>}
    </div>
  );
}
