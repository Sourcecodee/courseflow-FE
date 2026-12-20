import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle } from '@/components/icons';
import { AuthLayout } from './AuthLayout';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import { useNotifications } from '@/context/NotificationContext';
import { ApiError } from '@/lib/api';

const fieldClass = '!h-11 !rounded-none !border-0 !border-b !border-slate-300 !bg-transparent !px-0 !pl-3 !pr-10 !text-[15px] !shadow-none placeholder:!text-slate-400 focus:!border-brand-600 focus:!ring-0 dark:!border-slate-700 dark:!bg-transparent';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function describeError(err: unknown): string {
  if (err instanceof ApiError) {
    if (err.status === 0) return 'We could not reach the server. Check your connection and try again.';
    if (err.status === 400) return err.message || 'Please check the details you entered.';
    if (err.status === 401) return 'That email and password do not match. Please try again.';
    if (err.status >= 500) return 'The server is having trouble right now. Please try again shortly.';
    return err.message;
  }
  return 'Something went wrong while signing in. Please try again.';
}

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { success } = useNotifications();
  const navigate = useNavigate();

  const validate = () => {
    const next: { email?: string; password?: string } = {};
    if (!email.trim()) next.email = 'Enter your email address.';
    else if (!EMAIL_PATTERN.test(email.trim())) next.email = 'Enter a valid email address.';
    if (!password) next.password = 'Enter your password.';
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setLoading(true);
    try {
      await login(email.trim(), password);
      success('Welcome back!', 'You are signed in to CourseFlow.');
      navigate('/dashboard');
    } catch (err) {
      setFormError(describeError(err));
    } finally {
      setLoading(false);
    }
  };

  const useDemo = () => {
    setEmail('student@courseflow.io');
    setPassword('demo1234');
    setFieldErrors({});
    setFormError('');
  };

  return (
    <AuthLayout
      title="Welcome back."
      subtitle="Sign in to pick up right where you left off."
      footer={
        <div className="flex items-center justify-between gap-3">
          <Link to="/register" className="font-medium text-brand-600 underline decoration-brand-200 underline-offset-4 hover:decoration-brand-500 dark:text-brand-300">Create account</Link>
          <button type="button" onClick={useDemo} disabled={loading} className="text-slate-500 underline decoration-slate-300 underline-offset-4 hover:text-brand-600 disabled:opacity-50 dark:text-slate-400">Use demo</button>
        </div>
      }
    >
      {formError && (
        <div role="alert" aria-live="assertive" className="mb-5 flex items-start gap-2 border-l-2 border-brand-500 bg-brand-50 px-3 py-2 text-xs leading-relaxed text-brand-800 dark:bg-brand-950/30 dark:text-brand-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /><span>{formError}</span>
        </div>
      )}

      <form onSubmit={submit} noValidate className="space-y-6">
        <Input
          label="Email address"
          type="email"
          placeholder="you@example.com"
         
          className={fieldClass}
          value={email}
          onChange={(e) => { setEmail(e.target.value); setFieldErrors((f) => ({ ...f, email: undefined })); setFormError(''); }}
          error={fieldErrors.email}
          autoComplete="email"
          aria-invalid={!!fieldErrors.email}
          disabled={loading}
          required
        />
        <div className="space-y-1.5">
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Your password"
           
            className={fieldClass}
            trailing={
              <button type="button" onClick={() => setShowPassword((s) => !s)} disabled={loading} className="text-slate-400 hover:text-brand-600 disabled:opacity-50" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
            value={password}
            onChange={(e) => { setPassword(e.target.value); setFieldErrors((f) => ({ ...f, password: undefined })); setFormError(''); }}
            error={fieldErrors.password}
            autoComplete="current-password"
            aria-invalid={!!fieldErrors.password}
            disabled={loading}
            required
          />
          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-xs font-medium text-slate-500 underline decoration-slate-300 underline-offset-4 hover:text-brand-600 dark:text-slate-400">Forgot password?</Link>
          </div>
        </div>

        <Button type="submit" fullWidth size="lg" loading={loading} disabled={loading} className="!h-11 rounded-full">Sign in</Button>
      </form>
    </AuthLayout>
  );
}
