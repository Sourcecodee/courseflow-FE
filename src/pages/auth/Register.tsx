import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ArrowRight, AlertCircle } from '@/components/icons';
import { AuthLayout } from './AuthLayout';
import { Input, Select, Checkbox } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import { useNotifications } from '@/context/NotificationContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'student' as 'student' | 'instructor', terms: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { success } = useNotifications();
  const navigate = useNavigate();

  const set = (key: string, value: string | boolean) => { setForm((f) => ({ ...f, [key]: value })); setApiError(''); };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!/[\p{L}]/u.test(form.password) || !/[0-9]/.test(form.password) || form.password.length < 8) {
      next.password = 'Use at least 8 characters with a letter and a number.';
    }
    if (form.password !== form.confirm) next.confirm = 'Passwords do not match.';
    if (!form.terms) next.terms = 'Please accept the terms to continue.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    try {
      await register(form);
      success('Account created!', 'Welcome to CourseFlow.');
      navigate('/dashboard');
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Unable to create your account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start learning something new today — it's free."
      footer={<>Already have an account? <Link to="/login" className="font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400">Sign in</Link></>}
    >
      {apiError && (
        <div className="mb-5 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /><span>{apiError}</span>
        </div>
      )}
      <form onSubmit={submit} className="space-y-4">
        <Input label="Full name" placeholder="Alex Johnson" icon={<UserIcon className="h-4 w-4" />} value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" required />
        <Input label="Email address" type="email" placeholder="you@example.com" icon={<Mail className="h-4 w-4" />} value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" required />
        <Select
          label="I want to"
          value={form.role}
          onChange={(e) => set('role', e.target.value)}
          options={[
            { value: 'student', label: 'Learn as a student' },
            { value: 'instructor', label: 'Teach as an instructor' },
          ]}
        />
        <Input label="Password" type="password" placeholder="At least 8 characters, letter + number" icon={<Lock className="h-4 w-4" />} value={form.password} onChange={(e) => set('password', e.target.value)} error={errors.password} autoComplete="new-password" required />
        <Input label="Confirm password" type="password" placeholder="Re-enter your password" icon={<Lock className="h-4 w-4" />} value={form.confirm} onChange={(e) => set('confirm', e.target.value)} error={errors.confirm} autoComplete="new-password" required />
        <div>
          <Checkbox label="I agree to the Terms of Service and Privacy Policy" checked={form.terms} onChange={(e) => set('terms', e.target.checked)} />
          {errors.terms && <p className="mt-1 text-xs text-rose-600">{errors.terms}</p>}
        </div>
        <Button type="submit" fullWidth size="lg" loading={loading} rightIcon={<ArrowRight className="h-4 w-4" />}>Create account</Button>
      </form>
    </AuthLayout>
  );
}
