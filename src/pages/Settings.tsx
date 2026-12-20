import { useState } from 'react';
import { User, Bell, Palette, Shield, Trash2, Sun, Moon, Monitor, Check, Camera } from '@/components/icons';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useNotifications } from '@/context/NotificationContext';
import { useConfirm } from '@/context/ConfirmContext';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { cn, maskId } from '@/lib/utils';

function Toggle({ checked, onChange, label, description }: { checked: boolean; onChange: (v: boolean) => void; label: string; description: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div><p className="text-sm font-medium text-slate-800 dark:text-white">{label}</p><p className="mt-0.5 text-xs text-slate-400">{description}</p></div>
      <button onClick={() => onChange(!checked)} className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors', checked ? 'bg-brand-600' : 'bg-slate-200 dark:bg-slate-700')} role="switch" aria-checked={checked}>
        <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform', checked ? 'translate-x-[22px]' : 'translate-x-0.5')} />
      </button>
    </div>
  );
}

export default function Settings() {
  const { user, updateProfile } = useAuth();
  const { theme, setTheme } = useTheme();
  const { success } = useNotifications();
  const confirm = useConfirm();
  const [tab, setTab] = useState('profile');
  const [form, setForm] = useState({ name: user?.name ?? '', email: user?.email ?? '', bio: user?.bio ?? '', title: user?.title ?? '' });
  const [prefs, setPrefs] = useState({ email: true, push: false, weekly: true, marketing: false, progress: true, certificates: true });

  if (!user) return null;

  const saveProfile = () => { updateProfile(form); success('Profile updated', 'Your changes have been saved.'); };

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your account preferences and personal information." />

      <Tabs items={[
        { id: 'profile', label: 'Profile', icon: <User className="h-4 w-4" /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell className="h-4 w-4" /> },
        { id: 'appearance', label: 'Appearance', icon: <Palette className="h-4 w-4" /> },
        { id: 'security', label: 'Security', icon: <Shield className="h-4 w-4" /> },
      ]} active={tab} onChange={setTab} />

      {tab === 'profile' && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card>
              <CardHeader><CardTitle>Personal information</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Update your photo and personal details.</p></CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-center gap-4">
                  <Avatar name={form.name || user.name} color={user.avatarColor} size="xl" />
                  <div><Button variant="outline" size="sm" leftIcon={<Camera className="h-4 w-4" />} onClick={() => success('Upload started', 'Choose an image to update your avatar.')}>Change photo</Button><p className="mt-1.5 text-xs text-slate-400">JPG or PNG, max 2MB</p></div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <Input label="Email address" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <Input label="Headline" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Lifelong learner" />
                <Textarea label="Bio" rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Tell us a little about yourself…" />
                <div className="flex justify-end"><Button onClick={saveProfile} leftIcon={<Check className="h-4 w-4" />}>Save changes</Button></div>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Account</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-slate-500">Role</span><Badge variant="brand">{user.role}</Badge></div>
                <div className="flex justify-between"><span className="text-slate-500">User ID</span><span className="font-mono text-xs text-slate-700 dark:text-slate-300">{maskId(user.id)}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Joined</span><span className="text-slate-700 dark:text-slate-300">{user.joinedAt}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Status</span><Badge variant="success" dot>{user.status ?? 'active'}</Badge></div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {tab === 'notifications' && (
        <Card>
          <CardHeader><CardTitle>Notification preferences</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Choose what you want to hear about.</p></CardHeader>
          <CardContent className="max-w-2xl divide-y divide-slate-100 dark:divide-slate-800">
            <Toggle checked={prefs.email} onChange={(v) => setPrefs({ ...prefs, email: v })} label="Email notifications" description="Important updates delivered to your inbox" />
            <Toggle checked={prefs.push} onChange={(v) => setPrefs({ ...prefs, push: v })} label="Push notifications" description="Real-time alerts in your browser" />
            <Toggle checked={prefs.weekly} onChange={(v) => setPrefs({ ...prefs, weekly: v })} label="Weekly digest" description="A summary of your learning progress" />
            <Toggle checked={prefs.progress} onChange={(v) => setPrefs({ ...prefs, progress: v })} label="Progress reminders" description="Gentle nudges to keep your streak going" />
            <Toggle checked={prefs.certificates} onChange={(v) => setPrefs({ ...prefs, certificates: v })} label="Certificate updates" description="When a new certificate is available" />
            <Toggle checked={prefs.marketing} onChange={(v) => setPrefs({ ...prefs, marketing: v })} label="Product news" description="New features, offers and announcements" />
            <div className="pt-4"><Button onClick={() => success('Preferences saved', 'Your notification settings have been updated.')}>Save preferences</Button></div>
          </CardContent>
        </Card>
      )}

      {tab === 'appearance' && (
        <Card>
          <CardHeader><CardTitle>Appearance</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Customise how CourseFlow looks for you.</p></CardHeader>
          <CardContent>
            <p className="text-sm font-medium text-slate-800 dark:text-white">Theme</p>
            <p className="mt-1 text-xs text-slate-400">Select a theme that feels right for you.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { id: 'light' as const, label: 'Light', icon: Sun, preview: 'bg-white', bar: 'bg-slate-100' },
                { id: 'dark' as const, label: 'Dark', icon: Moon, preview: 'bg-slate-900', bar: 'bg-slate-800' },
                { id: 'system' as const, label: 'System', icon: Monitor, preview: 'bg-gradient-to-r from-white to-slate-900', bar: 'bg-slate-300' },
              ].map((o) => {
                const Icon = o.icon;
                const active = theme === o.id || (o.id === 'system' && !['light', 'dark'].includes(localStorage.getItem('courseflow-theme') ?? ''));
                return (
                  <button key={o.id} onClick={() => { if (o.id === 'system') { setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); } else setTheme(o.id); success('Theme updated', `${o.label} theme applied.`); }} className={cn('rounded-xl border-2 p-3 text-left transition', active ? 'border-brand-600' : 'border-slate-200 hover:border-slate-300 dark:border-slate-700')}>
                    <div className={cn('h-20 rounded-lg border border-slate-200 p-2 dark:border-slate-700', o.preview)}><div className={cn('h-2 w-3/4 rounded', o.bar)} /><div className={cn('mt-2 h-2 w-1/2 rounded', o.bar)} /><div className={cn('mt-3 h-6 w-full rounded', o.bar)} /></div>
                    <div className="mt-3 flex items-center gap-2"><Icon className="h-4 w-4 text-slate-500" /><span className="text-sm font-medium text-slate-800 dark:text-white">{o.label}</span>{active && <Check className="ml-auto h-4 w-4 text-brand-600" />}</div>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {tab === 'security' && (
        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Change password</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Use a strong password you haven't used elsewhere.</p></CardHeader>
            <CardContent className="max-w-lg space-y-4">
              <Input label="Current password" type="password" placeholder="Enter current password" />
              <Input label="New password" type="password" placeholder="At least 8 characters" />
              <Input label="Confirm new password" type="password" placeholder="Re-enter new password" />
              <Button onClick={() => success('Password changed', 'Your password has been updated successfully.')}>Update password</Button>
            </CardContent>
          </Card>
          <Card className="border-rose-200 dark:border-rose-900/50">
            <CardHeader><CardTitle className="text-rose-600 dark:text-rose-400">Danger zone</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">These actions are permanent and cannot be undone.</p></CardHeader>
            <CardContent><Button variant="danger" leftIcon={<Trash2 className="h-4 w-4" />} onClick={async () => { if (await confirm({ title: 'Delete account?', description: 'This will permanently remove your account and all of your learning data. This action cannot be undone.', confirmLabel: 'Delete account', variant: 'danger' })) success('Request received', 'Account deletion instructions were sent to your email.'); }}>Delete account</Button></CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
