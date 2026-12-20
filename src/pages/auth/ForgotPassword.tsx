import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2, Send, AlertCircle, Copy } from '@/components/icons';
import { AuthLayout } from './AuthLayout';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { authService } from '@/lib/auth';
import { useNotifications } from '@/context/NotificationContext';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [devToken, setDevToken] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { success } = useNotifications();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await authService.forgotPassword(email.trim());
      setDevToken(result.devToken ?? '');
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send the reset link. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    const resetUrl = `${window.location.origin}/reset-password?token=${devToken}`;
    return (
      <AuthLayout title="Check your inbox" subtitle="If an account exists for that email, a reset link is on its way." footer={<Link to="/login" className="font-medium text-brand-600 dark:text-brand-400">Back to sign in</Link>}>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 text-center dark:border-emerald-900 dark:bg-emerald-950/30">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">We sent a reset link to <strong className="text-slate-900 dark:text-white">{email}</strong>.</p>
          {devToken && (
            <div className="mt-4 rounded-lg border border-brand-200 bg-white p-3 text-left dark:border-brand-900 dark:bg-slate-900">
              <p className="text-xs font-medium text-brand-700 dark:text-brand-300">Demo mode — no email provider is configured</p>
              <p className="mt-1 break-all text-xs text-slate-500">Open this link to reset your password:</p>
              <div className="mt-2 flex items-center gap-2">
                <a href={resetUrl} className="min-w-0 flex-1 truncate text-xs font-medium text-brand-600 underline dark:text-brand-400">{resetUrl}</a>
                <button onClick={() => { navigator.clipboard?.writeText(resetUrl); success('Link copied'); }} className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" title="Copy link"><Copy className="h-4 w-4" /></button>
              </div>
            </div>
          )}
        </div>
        <Button variant="outline" fullWidth className="mt-5" onClick={() => setSent(false)}>Use a different email</Button>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Forgot your password?" subtitle="Enter your email and we'll send you a reset link." footer={<Link to="/login" className="inline-flex items-center gap-1.5 font-medium text-brand-600 dark:text-brand-400"><ArrowLeft className="h-3.5 w-3.5" /> Back to sign in</Link>}>
      {error && (
        <div className="mb-5 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /><span>{error}</span>
        </div>
      )}
      <form onSubmit={submit} className="space-y-5">
        <Input label="Email address" type="email" placeholder="you@example.com" icon={<Mail className="h-4 w-4" />} value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Button type="submit" fullWidth size="lg" loading={loading} rightIcon={<Send className="h-4 w-4" />}>Send reset link</Button>
      </form>
    </AuthLayout>
  );
}
