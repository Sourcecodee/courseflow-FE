import { Link } from 'react-router-dom';
import { BookOpen, Users, DollarSign, Medal, Plus, ArrowRight, Eye, MoreHorizontal, TrendingUp } from '@/components/icons';
import { useCourses, useUsers } from '@/lib/hooks';
import { useAuth } from '@/context/AuthContext';
import { PageHeader } from '@/components/common/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { Card, CardHeader, CardTitle, CardContent, SectionHeading } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Rating } from '@/components/ui/Rating';
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table';
import { Dropdown } from '@/components/ui/Dropdown';
import { PageSkeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { LineChart, BarChart } from '@/components/charts/Charts';
import { revenueSeries, enrollmentSeries } from '@/data/mockData';
import { formatCurrency, formatNumber } from '@/lib/utils';

export default function InstructorDashboard() {
  const { user } = useAuth();
  const coursesQ = useCourses();
  const usersQ = useUsers();

  if (coursesQ.isPending || usersQ.isPending) return <PageSkeleton />;
  if (coursesQ.isError || usersQ.isError) return <ErrorState onRetry={() => { coursesQ.refetch(); usersQ.refetch(); }} />;

  const courses = coursesQ.data ?? [];
  const totalStudents = courses.reduce((a, c) => a + c.students, 0);
  const totalReviews = courses.reduce((a, c) => a + c.reviews, 0);
  const avgRating = courses.reduce((a, c) => a + c.rating, 0) / Math.max(1, courses.length);
  const revenue = courses.reduce((a, c) => a + c.price * c.students * 0.1, 0);
  const students = (usersQ.data ?? []).filter((u) => u.role === 'student').slice(0, 5);

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome back, ${user?.name.split(' ').slice(-1)[0]}`}
        description="Here's what's happening with your courses today."
        actions={<Link to="/instructor/courses/new"><Button leftIcon={<Plus className="h-4 w-4" />}>Create course</Button></Link>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active courses" value={String(courses.length)} icon={<BookOpen className="h-5 w-5" />} trend={8} trendLabel="2 added this month" accent="brand" />
        <StatCard label="Total students" value={formatNumber(totalStudents)} icon={<Users className="h-5 w-5" />} trend={18} trendLabel="vs last month" accent="sky" />
        <StatCard label="Est. revenue" value={formatCurrency(revenue)} icon={<DollarSign className="h-5 w-5" />} trend={24} trendLabel="Growing steadily" accent="emerald" />
        <StatCard label="Average rating" value={avgRating.toFixed(1)} icon={<Medal className="h-5 w-5" />} trendLabel={`${formatNumber(totalReviews)} reviews`} accent="amber" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div><CardTitle>Revenue overview</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Monthly earnings across all courses</p></div>
            <Badge variant="success" dot><TrendingUp className="mr-1 h-3 w-3" /> +24.8%</Badge>
          </CardHeader>
          <CardContent><LineChart data={revenueSeries} color="#EC6136" height={240} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>New enrollments</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Students joined per month</p></CardHeader>
          <CardContent><BarChart data={enrollmentSeries} color="#EFA62E" height={240} /></CardContent>
        </Card>
      </div>

      <section>
        <SectionHeading title="Your top courses" description="Best performers by student count" action={<Link to="/instructor/courses" className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 dark:text-brand-400">Manage all <ArrowRight className="h-4 w-4" /></Link>} />
        <Card className="overflow-hidden">
          <Table>
            <THead><Th>Course</Th><Th>Status</Th><Th>Students</Th><Th>Rating</Th><Th>Revenue</Th><Th /></THead>
            <TBody>
              {[...courses].sort((a, b) => b.students - a.students).slice(0, 5).map((c) => (
                <Tr key={c.id}>
                  <Td><div className="flex items-center gap-3"><span className="h-9 w-12 shrink-0 rounded-md" style={{ background: c.gradient }} /><div><p className="font-medium text-slate-900 dark:text-white">{c.title}</p><p className="text-xs text-slate-400">{c.category}</p></div></div></Td>
                  <Td><Badge variant={c.status === 'published' ? 'success' : c.status === 'draft' ? 'neutral' : 'warning'} dot>{c.status}</Badge></Td>
                  <Td className="font-medium">{formatNumber(c.students)}</Td>
                  <Td><Rating value={c.rating} /></Td>
                  <Td className="font-medium">{formatCurrency(c.price * c.students * 0.1)}</Td>
                  <Td>
                    <Dropdown trigger={<button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><MoreHorizontal className="h-4 w-4" /></button>} items={[
                      { label: 'View course', icon: <Eye className="h-4 w-4" /> },
                      { label: 'Edit course', icon: <BookOpen className="h-4 w-4" /> },
                    ]} />
                  </Td>
                </Tr>
              ))}
            </TBody>
          </Table>
        </Card>
      </section>

      <Card>
        <CardHeader className="flex-row items-center justify-between"><div><CardTitle>Recent students</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Learners who joined your courses</p></div><Link to="/instructor/students" className="text-sm font-medium text-brand-600 dark:text-brand-400">View all</Link></CardHeader>
        <div className="grid gap-3 p-6 sm:grid-cols-2 lg:grid-cols-5">
          {students.map((s) => <div key={s.id} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800"><Avatar name={s.name} color={s.avatarColor} size="sm" /><div className="min-w-0"><p className="truncate text-sm font-medium text-slate-900 dark:text-white">{s.name}</p><p className="truncate text-xs text-slate-400">{s.email}</p></div></div>)}
        </div>
      </Card>
    </div>
  );
}
