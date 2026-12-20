import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, PlayCircle, Clock, BookOpen, Award, ArrowRight, SlidersHorizontal } from '@/components/icons';
import { useCourses, useEnrollments } from '@/lib/hooks';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Tabs } from '@/components/ui/Tabs';
import { SkeletonTable } from '@/components/ui/Skeleton';
import { Select } from '@/components/ui/Input';
import { CourseThumb } from '@/components/course/CourseCard';
import { formatDate } from '@/lib/utils';
import type { Course, Enrollment } from '@/types';

export default function MyLearning() {
  const coursesQ = useCourses();
  const enrollmentsQ = useEnrollments();
  const [tab, setTab] = useState('in-progress');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('recent');

  const items = useMemo(() => {
    const courses = coursesQ.data ?? [];
    const enrollments = enrollmentsQ.data ?? [];
    return enrollments
      .map((e) => ({ enrollment: e, course: courses.find((c) => c.id === e.courseId) }))
      .filter((x): x is { enrollment: Enrollment; course: Course } => !!x.course)
      .filter((x) => x.course.title.toLowerCase().includes(query.toLowerCase()))
      .filter((x) => {
        if (tab === 'completed') return x.enrollment.progress === 100 || x.enrollment.certificateEarned;
        if (tab === 'not-started') return x.enrollment.progress === 0;
        return x.enrollment.progress > 0 && x.enrollment.progress < 100;
      })
      .sort((a, b) => sort === 'progress' ? b.enrollment.progress - a.enrollment.progress : b.enrollment.enrolledAt.localeCompare(a.enrollment.enrolledAt));
  }, [coursesQ.data, enrollmentsQ.data, query, tab, sort]);

  if (coursesQ.isPending || enrollmentsQ.isPending) return <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"><SkeletonTable /></div>;
  if (coursesQ.isError || enrollmentsQ.isError) return <ErrorState onRetry={() => { coursesQ.refetch(); enrollmentsQ.refetch(); }} />;

  return (
    <div className="space-y-6">
      <PageHeader title="My learning" description="All your courses in one place. Pick up where you left off." actions={<Link to="/discover"><Button leftIcon={<BookOpen className="h-4 w-4" />}>Browse courses</Button></Link>} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Tabs className="flex-1" items={[
          { id: 'in-progress', label: 'In progress', count: (enrollmentsQ.data ?? []).filter((e) => e.progress > 0 && e.progress < 100).length },
          { id: 'completed', label: 'Completed', count: (enrollmentsQ.data ?? []).filter((e) => e.progress === 100 || e.certificateEarned).length },
          { id: 'not-started', label: 'Not started', count: (enrollmentsQ.data ?? []).filter((e) => e.progress === 0).length },
        ]} active={tab} onChange={setTab} />
        <div className="flex gap-2">
          <div className="relative flex-1 sm:w-52"><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search my courses" className="h-10 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-sm outline-none focus:border-brand-400 dark:border-slate-700 dark:bg-slate-900" /></div>
          <div className="w-36"><Select value={sort} onChange={(e) => setSort(e.target.value)} options={[{ value: 'recent', label: 'Recently enrolled' }, { value: 'progress', label: 'Highest progress' }]} /></div>
        </div>
      </div>

      {items.length === 0 ? (
        <EmptyState icon={<BookOpen className="h-7 w-7" />} title="No courses here yet" description={tab === 'in-progress' ? 'Enroll in a course to start learning and track your progress.' : 'Your courses in this category will appear here.'} action={<Link to="/discover"><Button>Find a course</Button></Link>} />
      ) : (
        <div className="space-y-4">
          {items.map(({ enrollment, course }) => (
            <Card key={enrollment.id} className="flex flex-col gap-4 overflow-hidden p-4 sm:flex-row">
              <Link to={`/course/${course.id}`} className="shrink-0"><CourseThumb course={course} className="h-32 w-full sm:h-28 sm:w-48" /></Link>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2"><Badge variant="brand">{course.category}</Badge>{enrollment.certificateEarned && <Badge variant="success"><Award className="h-3 w-3" /> Certificate earned</Badge>}</div>
                <Link to={`/course/${course.id}`} className="mt-2 block truncate font-semibold text-slate-900 hover:text-brand-600 dark:text-white">{course.title}</Link>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{course.instructor.name} · {course.lessons} lessons · {course.duration}</p>
                <div className="mt-4 max-w-lg">
                  <div className="mb-1.5 flex justify-between text-xs"><span className="text-slate-500 dark:text-slate-400">{enrollment.completedLessons} of {enrollment.totalLessons} lessons complete</span><span className="font-semibold text-brand-600 dark:text-brand-400">{enrollment.progress}%</span></div>
                  <ProgressBar value={enrollment.progress} />
                </div>
                <div className="mt-3 flex items-center gap-4 text-xs text-slate-400"><span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> Last accessed {enrollment.lastAccessed}</span><span>Enrolled {formatDate(enrollment.enrolledAt)}</span></div>
              </div>
              <div className="flex shrink-0 flex-row items-center gap-2 sm:flex-col sm:items-end sm:justify-center">
                <Link to={`/learn/${course.id}`}><Button size="sm" leftIcon={<PlayCircle className="h-4 w-4" />}>{enrollment.progress > 0 ? 'Continue' : 'Start'}</Button></Link>
                <Link to={`/course/${course.id}`} className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-brand-600 dark:text-slate-400">Course details <ArrowRight className="h-3.5 w-3.5" /></Link>
              </div>
            </Card>
          ))}
        </div>
      )}
      <p className="flex items-center justify-center gap-2 text-xs text-slate-400"><SlidersHorizontal className="h-3.5 w-3.5" /> Showing {items.length} enrolled courses</p>
    </div>
  );
}
