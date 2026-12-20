import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Search, Pencil, Trash2, Eye, MoreHorizontal, BookOpen, Users, CheckCircle2 } from '@/components/icons';
import { useCourses } from '@/lib/hooks';
import { useNotifications } from '@/context/NotificationContext';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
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
import { formatCurrency, formatNumber } from '@/lib/utils';
import type { Course } from '@/types';

export default function CourseManagement() {
  const { data: courses = [], isPending, isError, refetch } = useCourses();
  const { success } = useNotifications();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('all');
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState<Course | null>(null);
  const perPage = 6;

  const filtered = useMemo(() => courses.filter((c) => c.title.toLowerCase().includes(query.toLowerCase()) && (tab === 'all' || c.status === tab)), [courses, query, tab]);
  const pageData = filtered.slice((page - 1) * perPage, page * perPage);

  const remove = () => {
    success('Course deleted', `${toDelete?.title} has been removed.`);
    setToDelete(null);
  };

  if (isPending) return <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"><SkeletonTable /></div>;
  if (isError) return <ErrorState onRetry={refetch} />;

  return (
    <div className="space-y-6">
      <PageHeader title="My courses" description="Create, edit and manage your course catalogue." actions={<Link to="/instructor/courses/new"><Button leftIcon={<Plus className="h-4 w-4" />}>Create new course</Button></Link>} />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5"><div className="flex items-center justify-between"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{courses.length}</p><p className="text-xs text-slate-500">Total courses</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400"><BookOpen className="h-5 w-5" /></span></div></Card>
        <Card className="p-5"><div className="flex items-center justify-between"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{courses.filter((c) => c.status === 'published').length}</p><p className="text-xs text-slate-500">Published</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"><CheckCircle2 className="h-5 w-5" /></span></div></Card>
        <Card className="p-5"><div className="flex items-center justify-between"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{formatNumber(courses.reduce((a, c) => a + c.students, 0))}</p><p className="text-xs text-slate-500">Total students</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/50 dark:text-sky-400"><Users className="h-5 w-5" /></span></div></Card>
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <Tabs items={[{ id: 'all', label: 'All', count: courses.length }, { id: 'published', label: 'Published', count: courses.filter((c) => c.status === 'published').length }, { id: 'draft', label: 'Drafts', count: courses.filter((c) => c.status === 'draft').length }, { id: 'pending', label: 'In review', count: courses.filter((c) => c.status === 'pending').length }]} active={tab} onChange={(t) => { setTab(t); setPage(1); }} className="border-0" />
          <Input placeholder="Search courses…" icon={<Search className="h-4 w-4" />} value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} className="w-full sm:w-56" />
        </div>

        {filtered.length === 0 ? <div className="p-6"><EmptyState icon={<BookOpen className="h-7 w-7" />} title="No courses found" description="Try changing your filters or create a new course." action={<Link to="/instructor/courses/new"><Button>Create course</Button></Link>} /></div> : (
          <>
            <Table>
              <THead><Th>Course</Th><Th>Status</Th><Th>Students</Th><Th>Price</Th><Th>Updated</Th><Th /></THead>
              <TBody>
                {pageData.map((c) => (
                  <Tr key={c.id}>
                    <Td><div className="flex items-center gap-3"><CourseThumb course={c} className="h-10 w-14 rounded-md" showPlay={false} /><div className="min-w-0"><p className="max-w-52 truncate font-medium text-slate-900 dark:text-white">{c.title}</p><p className="text-xs text-slate-400">{c.category} · {c.lessons} lessons</p></div></div></Td>
                    <Td><Badge variant={c.status === 'published' ? 'success' : c.status === 'draft' ? 'neutral' : 'warning'} dot>{c.status}</Badge></Td>
                    <Td className="font-medium">{formatNumber(c.students)}</Td>
                    <Td className="font-medium">{formatCurrency(c.price)}</Td>
                    <Td className="text-slate-400">{c.updatedAt}</Td>
                    <Td>
                      <Dropdown trigger={<button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><MoreHorizontal className="h-4 w-4" /></button>} items={[
                        { label: 'Preview course', icon: <Eye className="h-4 w-4" />, onClick: () => navigate(`/course/${c.id}`) },
                        { label: 'Edit course', icon: <Pencil className="h-4 w-4" />, onClick: () => navigate(`/instructor/courses/${c.id}/edit`) },
                        { label: 'Delete', icon: <Trash2 className="h-4 w-4" />, danger: true, divider: true, onClick: () => setToDelete(c) },
                      ]} />
                    </Td>
                  </Tr>
                ))}
              </TBody>
            </Table>
            <Pagination page={page} totalPages={Math.max(1, Math.ceil(filtered.length / perPage))} onPageChange={setPage} total={filtered.length} perPage={perPage} />
          </>
        )}
      </Card>

      <Modal open={!!toDelete} onClose={() => setToDelete(null)} title="Delete course?" description="This action cannot be undone." footer={<><Button variant="outline" onClick={() => setToDelete(null)}>Cancel</Button><Button variant="danger" onClick={remove}>Delete course</Button></>}>
        <p className="text-sm text-slate-600 dark:text-slate-300">Are you sure you want to delete <strong className="text-slate-900 dark:text-white">{toDelete?.title}</strong>? All lessons, enrolments and progress associated with it will be removed.</p>
      </Modal>
    </div>
  );
}
