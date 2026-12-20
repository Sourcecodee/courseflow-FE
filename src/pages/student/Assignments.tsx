import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ClipboardList, CalendarDays, Clock, CheckCircle2, AlertCircle, Send, Eye, Trophy } from '@/components/icons';
import { useAssignments, useCourses, queryKeys } from '@/lib/hooks';
import { endpoints } from '@/lib/endpoints';
import { useNotifications } from '@/context/NotificationContext';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { Textarea } from '@/components/ui/Input';
import { SkeletonTable } from '@/components/ui/Skeleton';
import { formatDate } from '@/lib/utils';
import type { Assignment, AssignmentStatus } from '@/types';

const statusVariant: Record<AssignmentStatus, 'brand' | 'warning' | 'success' | 'danger'> = {
  pending: 'brand', submitted: 'warning', graded: 'success', overdue: 'danger',
};

export default function Assignments() {
  const assignmentsQ = useAssignments();
  const coursesQ = useCourses();
  const { success, error } = useNotifications();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState('all');
  const [selected, setSelected] = useState<Assignment | null>(null);
  const [submission, setSubmission] = useState('');

  const submitMutation = useMutation({
    mutationFn: ({ id, content }: { id: string; content: string }) => endpoints.submitAssignment(id, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.assignments });
      success('Assignment submitted', `${selected?.title} was submitted successfully.`);
      setSelected(null);
      setSubmission('');
    },
    onError: () => error('Could not submit', 'Please try again.'),
  });
  const submit = () => { if (selected) submitMutation.mutate({ id: selected.id, content: submission }); };

  if (assignmentsQ.isPending || coursesQ.isPending) return <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"><SkeletonTable /></div>;
  if (assignmentsQ.isError || coursesQ.isError) return <ErrorState onRetry={() => { assignmentsQ.refetch(); coursesQ.refetch(); }} />;

  const assignments = assignmentsQ.data ?? [];
  const courses = coursesQ.data ?? [];
  const filtered = tab === 'all' ? assignments : assignments.filter((a) => a.status === tab);
  const getCourse = (id: string) => courses.find((c) => c.id === id);

  const tabs = [
    { id: 'all', label: 'All', count: assignments.length },
    { id: 'pending' as const, label: 'Pending', count: assignments.filter((a) => a.status === 'pending').length },
    { id: 'submitted' as const, label: 'Submitted', count: assignments.filter((a) => a.status === 'submitted').length },
    { id: 'graded' as const, label: 'Graded', count: assignments.filter((a) => a.status === 'graded').length },
    { id: 'overdue' as const, label: 'Overdue', count: assignments.filter((a) => a.status === 'overdue').length },
  ].filter((t) => t.id === 'all' || t.count > 0);

  return (
    <div className="space-y-6">
      <PageHeader title="Assignments" description="Submit your work and track feedback from your instructors." actions={<Badge variant="brand" className="px-3 py-1.5"><ClipboardList className="h-3.5 w-3.5" /> {assignments.filter((a) => a.status === 'pending').length} pending</Badge>} />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400"><ClipboardList className="h-5 w-5" /></span><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{assignments.length}</p><p className="text-xs text-slate-500">Total assignments</p></div></div></Card>
        <Card className="p-5"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"><CheckCircle2 className="h-5 w-5" /></span><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{assignments.filter((a) => a.status === 'graded' || a.status === 'submitted').length}</p><p className="text-xs text-slate-500">Submitted</p></div></div></Card>
        <Card className="p-5"><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"><Trophy className="h-5 w-5" /></span><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{assignments.filter((a) => a.grade).reduce((a, x) => a + (x.grade ?? 0), 0) / Math.max(1, assignments.filter((a) => a.grade).length)}</p><p className="text-xs text-slate-500">Average grade</p></div></div></Card>
      </div>

      <Tabs items={tabs} active={tab} onChange={setTab} />

      {filtered.length === 0 ? <EmptyState title="No assignments found" description="Nothing to show in this category." /> : (
        <div className="space-y-3">
          {filtered.map((a) => {
            const course = getCourse(a.courseId);
            return (
              <Card key={a.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${a.status === 'overdue' ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/50' : a.status === 'graded' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50' : 'bg-brand-50 text-brand-600 dark:bg-brand-950/50'}`}>
                  {a.status === 'graded' ? <Trophy className="h-5 w-5" /> : a.status === 'overdue' ? <AlertCircle className="h-5 w-5" /> : <ClipboardList className="h-5 w-5" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold text-slate-900 dark:text-white">{a.title}</h3><Badge variant={statusVariant[a.status]}>{a.status}</Badge></div>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{course?.title} · {a.points} points</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400"><CalendarDays className="h-3.5 w-3.5" /> Due {formatDate(a.dueDate)}{a.grade !== undefined && <span className="ml-2 font-semibold text-emerald-600 dark:text-emerald-400">· Grade: {a.grade}/{a.points}</span>}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" leftIcon={<Eye className="h-4 w-4" />} onClick={() => setSelected(a)}>View</Button>
                  {(a.status === 'pending' || a.status === 'overdue') && <Button size="sm" leftIcon={<Send className="h-4 w-4" />} onClick={() => setSelected(a)}>Submit</Button>}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        description={selected ? `${getCourse(selected.courseId)?.title} · Due ${formatDate(selected.dueDate)}` : ''}
        footer={<>
          <Button variant="outline" onClick={() => setSelected(null)}>Cancel</Button>
          {(selected?.status === 'pending' || selected?.status === 'overdue') && <Button onClick={submit} leftIcon={<Send className="h-4 w-4" />}>Submit assignment</Button>}
        </>}
      >
        {selected && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{selected.description}</p>
            <div className="flex items-center gap-2 text-xs text-slate-400"><Clock className="h-3.5 w-3.5" /> {selected.points} points · {selected.status === 'graded' ? `Graded: ${selected.grade}/${selected.points}` : 'Awaiting submission'}</div>
            {(selected.status === 'pending' || selected.status === 'overdue') && <Textarea label="Your submission" placeholder="Paste your work or add notes here…" value={submission} onChange={(e) => setSubmission(e.target.value)} rows={6} />}
          </div>
        )}
      </Modal>
    </div>
  );
}
