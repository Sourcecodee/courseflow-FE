import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from '@/components/icons';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400"><Compass className="h-10 w-10" /></div>
      <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">404 · Page not found</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">Lost your way?</h1>
      <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">We couldn't find the page you're looking for. It may have moved or doesn't exist.</p>
      <Link to="/dashboard" className="mt-6"><Button leftIcon={<ArrowLeft className="h-4 w-4" />}>Back to dashboard</Button></Link>
    </div>
  );
}
