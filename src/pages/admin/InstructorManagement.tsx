import { useState } from 'react';
import { GraduationCap, Medal, Users, BookOpen, MoreHorizontal, Mail, Eye, UserX, BadgeCheck } from '@/components/icons';
import { useInstructors } from '@/lib/hooks';
import { useNotifications } from '@/context/NotificationContext';
import { useConfirm } from '@/context/ConfirmContext';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { Dropdown } from '@/components/ui/Dropdown';
import { Modal } from '@/components/ui/Modal';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { formatNumber } from '@/lib/utils';
import type { Instructor } from '@/types';

export default function InstructorManagement() {
  const { data: instructors = [], isPending, isError, refetch } = useInstructors();
  const { success } = useNotifications();
  const confirm = useConfirm();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Instructor | null>(null);

  const filtered = instructors.filter((i) => `${i.name} ${i.title}`.toLowerCase().includes(query.toLowerCase()));

  if (isPending) return <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{[1,2,3].map((i) => <SkeletonCard key={i} />)}</div>;
  if (isError) return <ErrorState onRetry={refetch} />;

  return (
    <div className="space-y-6">
      <PageHeader title="Instructors" description="Manage and review the educators teaching on CourseFlow." actions={<Input placeholder="Search instructors…" value={query} onChange={(e) => setQuery(e.target.value)} className="w-full sm:w-64" />} />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5"><div className="flex items-center justify-between"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{instructors.length}</p><p className="text-xs text-slate-500">Active instructors</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400"><GraduationCap className="h-5 w-5" /></span></div></Card>
        <Card className="p-5"><div className="flex items-center justify-between"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{formatNumber(instructors.reduce((a, i) => a + i.students, 0))}</p><p className="text-xs text-slate-500">Students taught</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/50 dark:text-sky-400"><Users className="h-5 w-5" /></span></div></Card>
        <Card className="p-5"><div className="flex items-center justify-between"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{(instructors.reduce((a, i) => a + i.rating, 0) / Math.max(1, instructors.length)).toFixed(2)}</p><p className="text-xs text-slate-500">Average rating</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"><Medal className="h-5 w-5" /></span></div></Card>
      </div>

      {filtered.length === 0 ? <EmptyState title="No instructors found" description="Try a different search term." /> : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((i) => (
            <Card key={i.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3"><Avatar name={i.name} color={i.avatarColor} size="lg" /><div><div className="flex items-center gap-1.5"><h3 className="font-semibold text-slate-900 dark:text-white">{i.name}</h3><BadgeCheck className="h-4 w-4 text-brand-600 dark:text-brand-400" /></div><p className="text-xs text-slate-400">{i.title}</p></div></div>
                <Dropdown trigger={<button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><MoreHorizontal className="h-4 w-4" /></button>} items={[
                  { label: 'View profile', icon: <Eye className="h-4 w-4" />, onClick: () => setSelected(i) },
                  { label: 'Send message', icon: <Mail className="h-4 w-4" />, onClick: () => success('Message sent', `Your message was sent to ${i.name}.`) },
                  { label: 'Suspend instructor', icon: <UserX className="h-4 w-4" />, danger: true, divider: true, onClick: async () => { if (await confirm({ title: 'Suspend instructor?', description: `${i.name} will lose access to their instructor account.`, confirmLabel: 'Suspend', variant: 'danger' })) success('Instructor suspended', `${i.name} can no longer access their account.`); } },
                ]} />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                <div className="text-center"><p className="text-sm font-semibold text-slate-900 dark:text-white">{i.courses}</p><p className="text-[11px] text-slate-400">Courses</p></div>
                <div className="text-center"><p className="text-sm font-semibold text-slate-900 dark:text-white">{formatNumber(i.students)}</p><p className="text-[11px] text-slate-400">Students</p></div>
                <div className="text-center"><p className="flex items-center justify-center gap-1 text-sm font-semibold text-slate-900 dark:text-white">{i.rating}</p><p className="text-[11px] text-slate-400">Rating</p></div>
              </div>
              <Button variant="outline" size="sm" fullWidth className="mt-4" onClick={() => setSelected(i)}>View profile</Button>
            </Card>
          ))}
        </div>
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Instructor profile" footer={<><Button variant="outline" onClick={() => setSelected(null)}>Close</Button><Button leftIcon={<Mail className="h-4 w-4" />} onClick={() => { success('Message sent', `Your message was sent to ${selected?.name}.`); setSelected(null); }}>Send message</Button></>}>
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-4"><Avatar name={selected.name} color={selected.avatarColor} size="xl" /><div><h3 className="text-lg font-semibold text-slate-900 dark:text-white">{selected.name}</h3><p className="text-sm text-slate-500">{selected.title}</p><Badge variant="success" className="mt-2"><BadgeCheck className="h-3 w-3" /> Verified instructor</Badge></div></div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{selected.name} is a verified instructor with a track record of high-quality courses and excellent student outcomes.</p>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200 p-3 text-center dark:border-slate-800"><BookOpen className="mx-auto h-4 w-4 text-brand-600" /><p className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">{selected.courses}</p><p className="text-xs text-slate-400">Courses</p></div>
              <div className="rounded-xl border border-slate-200 p-3 text-center dark:border-slate-800"><Users className="mx-auto h-4 w-4 text-brand-600" /><p className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">{formatNumber(selected.students)}</p><p className="text-xs text-slate-400">Students</p></div>
              <div className="rounded-xl border border-slate-200 p-3 text-center dark:border-slate-800"><Medal className="mx-auto h-4 w-4 text-brand-600" /><p className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">{selected.rating}</p><p className="text-xs text-slate-400">Rating</p></div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
