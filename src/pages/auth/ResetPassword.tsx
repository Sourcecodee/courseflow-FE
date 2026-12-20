import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, AlertCircle, CheckCircle2 } from '@/components/icons';
import { AuthLayout } from './AuthLayout';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { authService } from '@/lib/auth';
import { useNotifications } from '@/context/NotificationContext';

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { success } = useNotifications();
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return setError('This reset link is missing a token. Please request a new one.');
    if (!/[0-9]/.test(password) || !/[\p{L}]/u.test(password) || password.length < 8) {
      return setError('Use at least 8 characters with a letter and a number.');
    }
    if (password !== confirm) return setError('Passwords do not match.');
    setError('');
    setLoading(true);
    try {
      const result = await authService.resetPassword(token, password);
      success('Password updated', result.message || 'You can now sign in with your new password.');
      navigate('/login');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reset your password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Reset your password" subtitle="Choose a strong, unique password for your account." footer={<Link to="/login" className="font-medium text-brand-600 dark:text-brand-400">Back to sign in</Link>}>
      {error && (
        <div className="mb-5 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /><span>{error}</span>
        </div>
      )}
      <form onSubmit={submit} className="space-y-5">
        <Input label="New password" type="password" placeholder="At least 8 characters, letter + number" icon={<Lock className="h-4 w-4" />} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required />
        <Input label="Confirm new password" type="password" placeholder="Re-enter your password" icon={<Lock className="h-4 w-4" />} value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" required />
        <div className="flex items-start gap-2 rounded-lg bg-slate-50 p-3 text-xs text-slate-500 dark:bg-slate-900 dark:text-slate-400">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
          Use 8+ characters with at least one letter and one number.
        </div>
        <Button type="submit" fullWidth size="lg" loading={loading}>Update password</Button>
      </form>
    </AuthLayout>
  );
}
