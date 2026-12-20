import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Settings, BookOpen, Award, Star, MapPin, CalendarDays, Mail, GraduationCap, Edit3, Check } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useEnrollments, useCertificates } from '@/lib/hooks';
import { useNotifications } from '@/context/NotificationContext';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Input, Textarea } from '@/components/ui/Input';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ErrorState } from '@/components/common/ErrorState';
import { formatDate } from '@/lib/utils';
import { roleLabels } from '@/lib/navigation';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const enrollmentsQ = useEnrollments();
  const certificatesQ = useCertificates();
  const { success } = useNotifications();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name ?? '', title: user?.title ?? '', bio: user?.bio ?? '' });

  if (!user) return null;

  const enrollments = enrollmentsQ.data ?? [];
  const certificates = certificatesQ.data ?? [];
  const avgProgress = Math.round(enrollments.reduce((a, e) => a + e.progress, 0) / Math.max(1, enrollments.length));

  const save = () => {
    updateProfile(form);
    setEditing(false);
    success('Profile updated', 'Your profile has been saved.');
  };

  return (
    <div className="space-y-6">
      <PageHeader title="My profile" description="Your public learning identity." actions={<Link to="/settings"><Button variant="outline" leftIcon={<Settings className="h-4 w-4" />}>Settings</Button></Link>} />

      <Card className="overflow-hidden">
        <div className="h-32 sm:h-40" style={{ background: 'linear-gradient(135deg, #4f46e5, #6366f1, #818cf8)' }}>
          <div className="h-full w-full opacity-15" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        </div>
        <div className="relative px-6 pb-6">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <Avatar name={user.name} color={user.avatarColor} size="xl" className="ring-4 ring-white dark:ring-slate-900" />
              <div className="pb-1">
                <div className="flex items-center gap-2"><h2 className="text-xl font-semibold text-slate-900 dark:text-white">{user.name}</h2><Badge variant="brand">{roleLabels[user.role]}</Badge></div>
                <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{user.title || 'Lifelong learner'}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5" /> {user.email}</span>
                  <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> Joined {formatDate(user.joinedAt ?? '')}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Nairobi, Kenya</span>
                </div>
              </div>
            </div>
            <Button variant="outline" size="sm" leftIcon={<Edit3 className="h-4 w-4" />} onClick={() => setEditing(true)}>Edit profile</Button>
          </div>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">{user.bio || 'Passionate about continuous learning and building things that make a difference. Currently exploring web development, design and data science.'}</p>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-4">
        <Card className="p-5"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400"><BookOpen className="h-5 w-5" /></span><div><p className="text-xl font-semibold text-slate-900 dark:text-white">{enrollments.length}</p><p className="text-xs text-slate-500">Courses enrolled</p></div></div></Card>
        <Card className="p-5"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"><Award className="h-5 w-5" /></span><div><p className="text-xl font-semibold text-slate-900 dark:text-white">{certificates.length}</p><p className="text-xs text-slate-500">Certificates</p></div></div></Card>
        <Card className="p-5"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"><Star className="h-5 w-5" /></span><div><p className="text-xl font-semibold text-slate-900 dark:text-white">7</p><p className="text-xs text-slate-500">Day streak</p></div></div></Card>
        <Card className="p-5"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/50 dark:text-sky-400"><GraduationCap className="h-5 w-5" /></span><div><p className="text-xl font-semibold text-slate-900 dark:text-white">{avgProgress}%</p><p className="text-xs text-slate-500">Avg. progress</p></div></div></Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="border-b border-slate-100 px-6 py-5 dark:border-slate-800"><h3 className="font-semibold text-slate-900 dark:text-white">Learning progress</h3><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Your active courses</p></div>
          {enrollmentsQ.isPending ? <div className="p-6"><ProgressBar value={0} /></div> : enrollmentsQ.isError ? <div className="p-6"><ErrorState onRetry={enrollmentsQ.refetch} /></div> : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {enrollments.slice(0, 4).map((e) => <div key={e.id} className="px-6 py-4"><div className="mb-2 flex items-center justify-between text-sm"><span className="font-medium text-slate-800 dark:text-white">Course #{e.courseId.replace('c', '')}</span><span className="font-semibold text-brand-600 dark:text-brand-400">{e.progress}%</span></div><ProgressBar value={e.progress} size="sm" /></div>)}
            </div>
          )}
        </Card>
        <Card>
          <div className="border-b border-slate-100 px-6 py-5 dark:border-slate-800"><h3 className="font-semibold text-slate-900 dark:text-white">About me</h3></div>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Role</span><span className="font-medium text-slate-800 dark:text-white">{roleLabels[user.role]}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Courses</span><span className="font-medium text-slate-800 dark:text-white">{enrollments.length}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Certificates</span><span className="font-medium text-slate-800 dark:text-white">{certificates.length}</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Member since</span><span className="font-medium text-slate-800 dark:text-white">{formatDate(user.joinedAt ?? '', { month: 'long', year: 'numeric' })}</span></div>
          </CardContent>
        </Card>
      </div>

      <Modal open={editing} onClose={() => setEditing(false)} title="Edit profile" footer={<><Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button><Button onClick={save} leftIcon={<Check className="h-4 w-4" />}>Save changes</Button></>}>
        <div className="space-y-4">
          <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Input label="Headline" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Textarea label="Bio" rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
        </div>
      </Modal>
    </div>
  );
}
