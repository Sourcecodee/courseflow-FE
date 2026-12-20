import { Users, Eye, TrendingUp, Medal, Download, Filter } from '@/components/icons';
import { useCourses } from '@/lib/hooks';
import { useNotifications } from '@/context/NotificationContext';
import { PageHeader } from '@/components/common/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Input';
import { ErrorState } from '@/components/common/ErrorState';
import { PageSkeleton } from '@/components/ui/Skeleton';
import { LineChart, BarChart, DonutChart } from '@/components/charts/Charts';
import { revenueSeries, enrollmentSeries, categoryBreakdown, weeklyActivity } from '@/data/mockData';
import { formatCurrency, formatNumber } from '@/lib/utils';

export default function InstructorAnalytics() {
  const { data: courses = [], isPending, isError, refetch } = useCourses();
  const { success } = useNotifications();

  if (isPending) return <PageSkeleton />;
  if (isError) return <ErrorState onRetry={refetch} />;

  const revenue = courses.reduce((a, c) => a + c.price * c.students * 0.1, 0);

  return (
    <div className="space-y-8">
      <PageHeader title="Analytics" description="Understand your audience and track what's working." actions={<>
        <div className="w-36"><Select value="12" onChange={() => {}} options={[{ value: '12', label: 'Last 12 months' }, { value: '6', label: 'Last 6 months' }, { value: '30', label: 'Last 30 days' }]} /></div>
        <Button variant="outline" leftIcon={<Filter className="h-4 w-4" />}>Filters</Button>
        <Button variant="outline" leftIcon={<Download className="h-4 w-4" />} onClick={() => success('Report generated', 'Your analytics report is downloading.')}>Export</Button>
      </>} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total revenue" value={formatCurrency(revenue)} icon={<TrendingUp className="h-5 w-5" />} trend={24} trendLabel="vs last year" accent="emerald" />
        <StatCard label="Course views" value={formatNumber(courses.reduce((a, c) => a + c.students * 4, 0))} icon={<Eye className="h-5 w-5" />} trend={16} accent="sky" />
        <StatCard label="New students" value={formatNumber(courses.reduce((a, c) => a + c.students, 0) / 10)} icon={<Users className="h-5 w-5" />} trend={21} accent="brand" />
        <StatCard label="Avg. rating" value={(courses.reduce((a, c) => a + c.rating, 0) / Math.max(1, courses.length)).toFixed(2)} icon={<Medal className="h-5 w-5" />} trend={3} accent="amber" />
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between"><div><CardTitle>Revenue over time</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Gross earnings from course sales</p></div><Badge variant="success" dot>Growing</Badge></CardHeader>
        <div className="p-6"><LineChart data={revenueSeries} height={280} /></div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Enrollments</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">New students per month</p></CardHeader>
          <div className="p-6"><BarChart data={enrollmentSeries} color="#D98A1E" height={240} /></div>
        </Card>
        <Card>
          <CardHeader><CardTitle>Engagement by day</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Average active minutes</p></CardHeader>
          <div className="p-6"><BarChart data={weeklyActivity} color="#7FAF72" height={240} /></div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Audience by category</CardTitle></CardHeader>
          <div className="p-6"><DonutChart data={categoryBreakdown} size={180} /></div>
        </Card>
        <Card>
          <CardHeader><CardTitle>Top performing courses</CardTitle></CardHeader>
          <div className="space-y-4 p-6">
            {[...courses].sort((a, b) => b.students - a.students).slice(0, 5).map((c, i) => (
              <div key={c.id} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-600 dark:bg-brand-950/50 dark:text-brand-400">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate text-sm text-slate-700 dark:text-slate-300">{c.title}</span>
                <span className="text-sm font-medium text-slate-900 dark:text-white">{formatNumber(c.students)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
