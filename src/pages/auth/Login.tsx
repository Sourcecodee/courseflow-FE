import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from '@/components/icons';
import { AuthLayout } from './AuthLayout';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import { useNotifications } from '@/context/NotificationContext';
import { ApiError } from '@/lib/api';

const fieldClass = '!h-11 !rounded-none !border-0 !border-b !border-slate-300 !bg-transparent !px-0 !pl-10 !pr-10 !text-[15px] !shadow-none placeholder:!text-slate-400 focus:!border-brand-600 focus:!ring-0 dark:!border-slate-700 dark:!bg-transparent';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { success } = useNotifications();
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email.trim(), password);
      success('Welcome back!', 'You are signed in to CourseFlow.');
      navigate('/dashboard');
    } catch (err) {
      setError(
        err instanceof ApiError && err.status === 401
          ? "We couldn't sign you in. Check your email and password."
          : err instanceof Error ? err.message : 'Unable to sign in. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  const useDemo = () => {
    setEmail('student@courseflow.io');
    setPassword('demo1234');
    setError('');
  };

  return (
    <AuthLayout
      title="Welcome back."
      subtitle="Sign in to pick up right where you left off."
      footer={
        <div className="flex items-center justify-between gap-3">
          <Link to="/register" className="font-medium text-brand-600 underline decoration-brand-200 underline-offset-4 hover:decoration-brand-500 dark:text-brand-300">Create account</Link>
          <button type="button" onClick={useDemo} className="text-slate-500 underline decoration-slate-300 underline-offset-4 hover:text-brand-600 dark:text-slate-400">Use demo</button>
        </div>
      }
    >
      {error && (
        <div className="mb-5 flex items-start gap-2 border-l-2 border-brand-500 bg-brand-50 px-3 py-2 text-xs leading-relaxed text-brand-800 dark:bg-brand-950/30 dark:text-brand-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /><span>{error}</span>
        </div>
      )}

      <form onSubmit={submit} className="space-y-6">
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
          icon={<Mail className="h-4 w-4" />}
          className={fieldClass}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />
        <div className="space-y-1.5">
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Your password"
            icon={<Lock className="h-4 w-4" />}
            className={fieldClass}
            trailing={
              <button type="button" onClick={() => setShowPassword((s) => !s)} className="text-slate-400 hover:text-brand-600" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-xs font-medium text-slate-500 underline decoration-slate-300 underline-offset-4 hover:text-brand-600 dark:text-slate-400">Forgot password?</Link>
          </div>
        </div>

        <Button type="submit" fullWidth size="lg" loading={loading} className="!h-11 rounded-full">Sign in</Button>
      </form>
    </AuthLayout>
  );
}
