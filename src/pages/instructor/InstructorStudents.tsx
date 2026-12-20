import { useMemo, useState } from 'react';
import { Search, Mail, MoreHorizontal, UserCheck, UserX, Users, GraduationCap, Download, Eye } from '@/components/icons';
import { useUsers, useCourses } from '@/lib/hooks';
import { useNotifications } from '@/context/NotificationContext';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table';
import { Dropdown } from '@/components/ui/Dropdown';
import { Modal } from '@/components/ui/Modal';
import { Pagination } from '@/components/ui/Pagination';
import { SkeletonTable } from '@/components/ui/Skeleton';
import { formatDate } from '@/lib/utils';
import type { User } from '@/types';

export default function InstructorStudents() {
  const usersQ = useUsers();
  const coursesQ = useCourses();
  const { success } = useNotifications();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<User | null>(null);
  const [page, setPage] = useState(1);
  const perPage = 8;

  const students = useMemo(() => (usersQ.data ?? []).filter((u) => u.role === 'student').filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(query.toLowerCase())), [usersQ.data, query]);
  const pageData = students.slice((page - 1) * perPage, page * perPage);

  if (usersQ.isPending || coursesQ.isPending) return <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"><SkeletonTable rows={8} /></div>;
  if (usersQ.isError || coursesQ.isError) return <ErrorState onRetry={() => { usersQ.refetch(); coursesQ.refetch(); }} />;

  return (
    <div className="space-y-6">
      <PageHeader title="Students" description="Manage the learners enrolled in your courses." actions={<Button variant="outline" leftIcon={<Download className="h-4 w-4" />} onClick={() => success('Export started', 'Student list is being prepared as CSV.')}>Export</Button>} />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5"><div className="flex items-center justify-between"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{students.length}</p><p className="text-xs text-slate-500">Total students</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400"><Users className="h-5 w-5" /></span></div></Card>
        <Card className="p-5"><div className="flex items-center justify-between"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{students.filter((s) => s.status === 'active').length}</p><p className="text-xs text-slate-500">Active learners</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"><UserCheck className="h-5 w-5" /></span></div></Card>
        <Card className="p-5"><div className="flex items-center justify-between"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">73%</p><p className="text-xs text-slate-500">Avg. completion</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"><GraduationCap className="h-5 w-5" /></span></div></Card>
      </div>

      <Card className="overflow-hidden">
        <div className="p-4"><Input placeholder="Search students by name or email…" icon={<Search className="h-4 w-4" />} value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} className="max-w-sm" /></div>
        <Table>
          <THead><Th>Student</Th><Th>Status</Th><Th>Courses</Th><Th>Progress</Th><Th>Joined</Th><Th /></THead>
          <TBody>
            {pageData.map((s, i) => (
              <Tr key={s.id}>
                <Td><div className="flex items-center gap-3"><Avatar name={s.name} color={s.avatarColor} size="sm" /><div><p className="font-medium text-slate-900 dark:text-white">{s.name}</p><p className="text-xs text-slate-400">{s.email}</p></div></div></Td>
                <Td><Badge variant={s.status === 'active' ? 'success' : 'danger'} dot>{s.status}</Badge></Td>
                <Td className="font-medium">{1 + (i % 4)}</Td>
                <Td><div className="w-28"><ProgressBar value={[92, 68, 45, 78, 31, 100][i % 6]} size="sm" showLabel /></div></Td>
                <Td className="text-slate-400">{formatDate(s.joinedAt ?? '')}</Td>
                <Td>
                  <Dropdown trigger={<button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><MoreHorizontal className="h-4 w-4" /></button>} items={[
                    { label: 'View profile', icon: <Eye className="h-4 w-4" />, onClick: () => setSelected(s) },
                    { label: 'Send message', icon: <Mail className="h-4 w-4" />, onClick: () => success('Message sent', `Your message was sent to ${s.name}.`) },
                    { label: s.status === 'active' ? 'Suspend student' : 'Reactivate', icon: s.status === 'active' ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />, danger: s.status === 'active', divider: true },
                  ]} />
                </Td>
              </Tr>
            ))}
          </TBody>
        </Table>
        <Pagination page={page} totalPages={Math.max(1, Math.ceil(students.length / perPage))} onPageChange={setPage} total={students.length} perPage={perPage} />
      </Card>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Student profile" description="Overview of this learner" footer={<><Button variant="outline" onClick={() => setSelected(null)}>Close</Button><Button leftIcon={<Mail className="h-4 w-4" />} onClick={() => { success('Message sent', `Your message was sent to ${selected?.name}.`); setSelected(null); }}>Send message</Button></>}>
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-4"><Avatar name={selected.name} color={selected.avatarColor} size="xl" /><div><h3 className="text-lg font-semibold text-slate-900 dark:text-white">{selected.name}</h3><p className="text-sm text-slate-500">{selected.email}</p><Badge variant={selected.status === 'active' ? 'success' : 'danger'} className="mt-2">{selected.status}</Badge></div></div>
            <div className="grid grid-cols-3 gap-3">
              {[{ label: 'Courses', value: '4' }, { label: 'Completed', value: '3' }, { label: 'Avg. score', value: '86%' }].map((s) => <div key={s.label} className="rounded-xl border border-slate-200 p-3 text-center dark:border-slate-800"><p className="text-xl font-semibold text-slate-900 dark:text-white">{s.value}</p><p className="text-xs text-slate-400">{s.label}</p></div>)}
            </div>
            <div><div className="mb-1.5 flex justify-between text-sm"><span className="text-slate-500">Overall progress</span><span className="font-semibold text-brand-600">72%</span></div><ProgressBar value={72} /></div>
            <p className="text-xs text-slate-400">Joined {formatDate(selected.joinedAt ?? '')}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
