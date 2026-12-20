import { Link } from 'react-router-dom';
import { BookOpen, Clock, ClipboardList, Award, ArrowRight, PlayCircle, ChevronRight, Flame, CalendarDays } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCourses, useEnrollments, useAssignments, useCertificates } from '@/lib/hooks';
import { StatCard } from '@/components/ui/StatCard';
import { Card, CardContent, CardHeader, CardTitle, SectionHeading } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { PageSkeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { CourseCard } from '@/components/course/CourseCard';
import { BarChart } from '@/components/charts/Charts';
import { weeklyActivity } from '@/data/mockData';
import { formatDate } from '@/lib/utils';
import type { Course, Enrollment } from '@/types';

function ContinueCard({ enrollment, course }: { enrollment: Enrollment; course: Course }) {
  return (
    <Link to={`/learn/${course.id}`} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900">
      <div className="relative h-28" style={{ background: course.gradient }}>
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-sm transition-transform group-hover:scale-110"><PlayCircle className="h-6 w-6" /></span>
        </span>
        <Badge className="absolute left-3 top-3 border-0 bg-white/95 text-slate-700 dark:bg-slate-900/90 dark:text-white">{course.category}</Badge>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-1 text-sm font-semibold text-slate-900 dark:text-white">{course.title}</h3>
        <p className="mt-0.5 text-xs text-slate-400">Last accessed {enrollment.lastAccessed}</p>
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">{enrollment.completedLessons} of {enrollment.totalLessons} lessons</span>
            <span className="font-semibold text-brand-600 dark:text-brand-400">{enrollment.progress}%</span>
          </div>
          <ProgressBar value={enrollment.progress} />
        </div>
      </div>
    </Link>
  );
}

export default function StudentDashboard() {
  const { user } = useAuth();
  const coursesQ = useCourses();
  const enrollmentsQ = useEnrollments();
  const assignmentsQ = useAssignments();
  const certificatesQ = useCertificates();

  if (coursesQ.isPending || enrollmentsQ.isPending || assignmentsQ.isPending) return <PageSkeleton />;
  if (coursesQ.isError || enrollmentsQ.isError) return <ErrorState onRetry={() => { coursesQ.refetch(); enrollmentsQ.refetch(); }} />;

  const courses = coursesQ.data ?? [];
  const enrollments = enrollmentsQ.data ?? [];
  const assignments = assignmentsQ.data ?? [];
  const enrolledCourses = enrollments.map((e) => ({ enrollment: e, course: courses.find((c) => c.id === e.courseId) })).filter((x) => x.course) as Array<{ enrollment: Enrollment; course: Course }>;
  const recommended = courses.filter((c) => !enrollments.some((e) => e.courseId === c.id)).slice(0, 3);
  const pending = assignments.filter((a) => a.status === 'pending' || a.status === 'overdue');
  const avgProgress = Math.round(enrollments.reduce((a, e) => a + e.progress, 0) / Math.max(1, enrollments.length));

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-brand-600 dark:text-brand-400">Your learning space</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">Good morning, {user?.name.split(' ')[0]} 👋</h1>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">You're making great progress. Keep the momentum going!</p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <Flame className="h-5 w-5 text-orange-500" />
          <div><p className="text-sm font-semibold text-slate-900 dark:text-white">7 day streak</p><p className="text-xs text-slate-400">Personal best: 12 days</p></div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Courses enrolled" value={String(enrollments.length)} icon={<BookOpen className="h-5 w-5" />} trend={12} trendLabel="vs last month" accent="brand" />
        <StatCard label="Average progress" value={`${avgProgress}%`} icon={<Clock className="h-5 w-5" />} trend={5} trendLabel="Steady improvement" accent="sky" />
        <StatCard label="Assignments due" value={String(pending.length)} icon={<ClipboardList className="h-5 w-5" />} trendLabel="This week" accent="amber" />
        <StatCard label="Certificates earned" value={String(certificatesQ.data?.length ?? 0)} icon={<Award className="h-5 w-5" />} trend={50} trendLabel="Keep it up!" accent="emerald" />
      </div>

      <section>
        <SectionHeading
          title="Continue learning"
          description="Pick up right where you left off"
          action={<Link to="/my-learning" className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:gap-2 dark:text-brand-400">View all <ArrowRight className="h-4 w-4" /></Link>}
        />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {enrolledCourses.slice(0, 3).map(({ enrollment, course }) => <ContinueCard key={enrollment.id} enrollment={enrollment} course={course} />)}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div><CardTitle>Learning activity</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Hours spent learning this week</p></div>
            <Badge variant="success" dot>On track</Badge>
          </CardHeader>
          <CardContent><BarChart data={weeklyActivity} color="#6366f1" height={200} /></CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Upcoming deadlines</CardTitle></CardHeader>
          <CardContent className="space-y-1">
            {pending.slice(0, 3).map((a) => (
              <Link key={a.id} to="/assignments" className="flex items-start gap-3 rounded-lg p-2.5 transition hover:bg-slate-50 dark:hover:bg-slate-800">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400"><CalendarDays className="h-4 w-4" /></div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-800 dark:text-white">{a.title}</p>
                  <p className="text-xs text-slate-400">Due {formatDate(a.dueDate, { month: 'short', day: 'numeric' })}</p>
                </div>
                <ChevronRight className="mt-1 h-4 w-4 text-slate-300" />
              </Link>
            ))}
            {pending.length === 0 && <p className="py-8 text-center text-sm text-slate-400">All caught up! 🎉</p>}
          </CardContent>
        </Card>
      </div>

      <section>
        <SectionHeading title="Recommended for you" description="Handpicked based on your interests" action={<Link to="/discover" className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 dark:text-brand-400">Explore all <ArrowRight className="h-4 w-4" /></Link>} />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {recommended.map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
      </section>
    </div>
  );
}
