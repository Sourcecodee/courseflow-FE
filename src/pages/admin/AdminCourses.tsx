import { useMemo, useState } from 'react';
import { Search, MoreHorizontal, Eye, Check, X, Clock, CheckCircle2 } from '@/components/icons';
import { useCourses } from '@/lib/hooks';
import { useNotifications } from '@/context/NotificationContext';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Tabs } from '@/components/ui/Tabs';
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table';
import { Dropdown } from '@/components/ui/Dropdown';
import { Modal } from '@/components/ui/Modal';
import { Pagination } from '@/components/ui/Pagination';
import { SkeletonTable } from '@/components/ui/Skeleton';
import { CourseThumb } from '@/components/course/CourseCard';
import { formatNumber } from '@/lib/utils';
import type { Course } from '@/types';

export default function AdminCourses() {
  const { data: courses = [], isPending, isError, refetch } = useCourses();
  const { success } = useNotifications();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('all');
  const [selected, setSelected] = useState<Course | null>(null);
  const [action, setAction] = useState<'approve' | 'reject' | null>(null);
  const [page, setPage] = useState(1);
  const perPage = 7;

  const filtered = useMemo(() => courses.filter((c) => c.title.toLowerCase().includes(query.toLowerCase()) && (tab === 'all' || c.status === tab)), [courses, query, tab]);
  const pageData = filtered.slice((page - 1) * perPage, page * perPage);

  const confirm = () => {
    if (!selected) return;
    success(action === 'approve' ? 'Course approved' : 'Course rejected', `${selected.title} has been ${action === 'approve' ? 'published' : 'sent back for revision'}.`);
    setAction(null);
    setSelected(null);
  };

  if (isPending) return <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"><SkeletonTable /></div>;
  if (isError) return <ErrorState onRetry={refetch} />;

  return (
    <div className="space-y-6">
      <PageHeader title="Course moderation" description="Review, approve and manage all courses on the platform." />

      <div className="grid gap-4 sm:grid-cols-4">
        <Card className="p-5"><p className="text-2xl font-semibold text-slate-900 dark:text-white">{courses.length}</p><p className="text-xs text-slate-500">Total courses</p></Card>
        <Card className="p-5"><p className="text-2xl font-semibold text-emerald-600 dark:text-emerald-400">{courses.filter((c) => c.status === 'published').length}</p><p className="text-xs text-slate-500">Published</p></Card>
        <Card className="p-5"><p className="text-2xl font-semibold text-amber-600 dark:text-amber-400">{courses.filter((c) => c.status === 'pending').length}</p><p className="text-xs text-slate-500">In review</p></Card>
        <Card className="p-5"><p className="text-2xl font-semibold text-slate-400">{courses.filter((c) => c.status === 'draft').length}</p><p className="text-xs text-slate-500">Drafts</p></Card>
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <Tabs items={[{ id: 'all', label: 'All', count: courses.length }, { id: 'published', label: 'Published', count: courses.filter((c) => c.status === 'published').length }, { id: 'pending', label: 'In review', count: courses.filter((c) => c.status === 'pending').length }, { id: 'draft', label: 'Drafts', count: courses.filter((c) => c.status === 'draft').length }]} active={tab} onChange={(t) => { setTab(t); setPage(1); }} className="border-0" />
          <Input placeholder="Search courses…" icon={<Search className="h-4 w-4" />} value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} className="w-full sm:w-56" />
        </div>
        <Table>
          <THead><Th>Course</Th><Th>Instructor</Th><Th>Status</Th><Th>Students</Th><Th>Updated</Th><Th /></THead>
          <TBody>
            {pageData.map((c) => (
              <Tr key={c.id}>
                <Td><div className="flex items-center gap-3"><CourseThumb course={c} className="h-10 w-14 rounded-md" showPlay={false} /><div className="min-w-0"><p className="max-w-52 truncate font-medium text-slate-900 dark:text-white">{c.title}</p><p className="text-xs text-slate-400">{c.category} · {c.lessons} lessons</p></div></div></Td>
                <Td><span className="text-slate-600 dark:text-slate-300">{c.instructor.name}</span></Td>
                <Td><Badge variant={c.status === 'published' ? 'success' : c.status === 'draft' ? 'neutral' : 'warning'} dot>{c.status}</Badge></Td>
                <Td className="font-medium">{formatNumber(c.students)}</Td>
                <Td className="text-slate-400">{c.updatedAt}</Td>
                <Td>
                  <Dropdown trigger={<button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><MoreHorizontal className="h-4 w-4" /></button>} items={[
                    { label: 'View details', icon: <Eye className="h-4 w-4" />, onClick: () => setSelected(c) },
                    { label: 'Approve', icon: <Check className="h-4 w-4" />, onClick: () => { setSelected(c); setAction('approve'); } },
                    { label: 'Reject', icon: <X className="h-4 w-4" />, danger: true, divider: true, onClick: () => { setSelected(c); setAction('reject'); } },
                  ]} />
                </Td>
              </Tr>
            ))}
          </TBody>
        </Table>
        <Pagination page={page} totalPages={Math.max(1, Math.ceil(filtered.length / perPage))} onPageChange={setPage} total={filtered.length} perPage={perPage} />
      </Card>

      <Modal open={!!selected && !action} onClose={() => setSelected(null)} title="Course details" footer={<><Button variant="outline" onClick={() => setSelected(null)}>Close</Button>{selected?.status !== 'published' && <Button onClick={() => setAction('approve')} leftIcon={<Check className="h-4 w-4" />}>Approve course</Button>}</>}>
        {selected && (
          <div className="space-y-4">
            <CourseThumb course={selected} className="h-40" />
            <div><div className="flex flex-wrap gap-2"><Badge variant="brand">{selected.category}</Badge><Badge variant="neutral">{selected.level}</Badge><Badge variant={selected.status === 'published' ? 'success' : 'warning'}>{selected.status}</Badge></div><h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">{selected.title}</h3><p className="mt-1 text-sm text-slate-500">{selected.subtitle}</p></div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{selected.description}</p>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200 p-3 text-center dark:border-slate-800"><p className="text-lg font-semibold text-slate-900 dark:text-white">{formatNumber(selected.students)}</p><p className="text-xs text-slate-400">Students</p></div>
              <div className="rounded-xl border border-slate-200 p-3 text-center dark:border-slate-800"><p className="text-lg font-semibold text-slate-900 dark:text-white">{selected.lessons}</p><p className="text-xs text-slate-400">Lessons</p></div>
              <div className="rounded-xl border border-slate-200 p-3 text-center dark:border-slate-800"><p className="text-lg font-semibold text-slate-900 dark:text-white">{selected.rating}</p><p className="text-xs text-slate-400">Rating</p></div>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!action} onClose={() => setAction(null)} title={action === 'approve' ? 'Approve course?' : 'Reject course?'} description={action === 'approve' ? 'The course will become visible to all students.' : 'The instructor will be notified to make revisions.'} footer={<><Button variant="outline" onClick={() => setAction(null)}>Cancel</Button><Button variant={action === 'approve' ? 'primary' : 'danger'} onClick={confirm}>{action === 'approve' ? 'Approve' : 'Reject'}</Button></>}>
        <p className="text-sm text-slate-600 dark:text-slate-300">{action === 'approve' ? <><CheckCircle2 className="mb-2 h-8 w-8 text-emerald-500" /> <strong>{selected?.title}</strong> will be published and available to learners immediately.</> : <><Clock className="mb-2 h-8 w-8 text-amber-500" /> <strong>{selected?.title}</strong> will be returned to the instructor with a revision request.</>}</p>
      </Modal>

    </div>
  );
}
