import { Link } from 'react-router-dom';
import { Users, GraduationCap, BookOpen, DollarSign, ArrowRight, ShieldCheck, Activity, Clock } from '@/components/icons';
import { useUsers, useCourses, useActivityLogs } from '@/lib/hooks';
import { PageHeader } from '@/components/common/PageHeader';
import { StatCard } from '@/components/ui/StatCard';
import { Card, CardHeader, CardTitle, SectionHeading } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { PageSkeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/common/ErrorState';
import { LineChart, DonutChart } from '@/components/charts/Charts';
import { revenueSeries } from '@/data/mockData';
import { formatCurrency, formatNumber, timeAgo } from '@/lib/utils';

const logCategoryVariant = { auth: 'info', course: 'brand', user: 'warning', system: 'neutral', payment: 'success' } as const;

export default function AdminDashboard() {
  const usersQ = useUsers();
  const coursesQ = useCourses();
  const logsQ = useActivityLogs();

  if (usersQ.isPending || coursesQ.isPending || logsQ.isPending) return <PageSkeleton />;
  if (usersQ.isError || coursesQ.isError || logsQ.isError) return <ErrorState onRetry={() => { usersQ.refetch(); coursesQ.refetch(); logsQ.refetch(); }} />;

  const users = usersQ.data ?? [];
  const courses = coursesQ.data ?? [];
  const logs = logsQ.data ?? [];
  const revenue = courses.reduce((a, c) => a + c.price * c.students * 0.1, 0);
  const pending = courses.filter((c) => c.status === 'pending').length;

  return (
    <div className="space-y-8">
      <PageHeader title="Platform overview" description="A high-level view of everything happening on CourseFlow." actions={<Badge variant="brand" className="px-3 py-1.5"><ShieldCheck className="h-3.5 w-3.5" /> Admin workspace</Badge>} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total users" value={formatNumber(users.length * 1240)} icon={<Users className="h-5 w-5" />} trend={14} trendLabel="12.4K registered" accent="brand" />
        <StatCard label="Instructors" value={formatNumber(courses.filter((c) => c.instructor).length * 86)} icon={<GraduationCap className="h-5 w-5" />} trend={8} accent="violet" />
        <StatCard label="Active courses" value={formatNumber(courses.length * 148)} icon={<BookOpen className="h-5 w-5" />} trend={11} accent="sky" />
        <StatCard label="Platform revenue" value={formatCurrency(revenue * 12)} icon={<DollarSign className="h-5 w-5" />} trend={22} trendLabel="All-time gross" accent="emerald" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between"><div><CardTitle>Platform revenue</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Monthly gross volume</p></div><Badge variant="success" dot>+22.4%</Badge></CardHeader>
          <div className="p-6"><LineChart data={revenueSeries} color="#EC6136" height={240} /></div>
        </Card>
        <Card>
          <CardHeader><CardTitle>User distribution</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">By account role</p></CardHeader>
          <div className="p-6"><DonutChart data={[
            { name: 'Students', value: 82, color: '#D98A1E' },
            { name: 'Instructors', value: 13, color: '#7FAF72' },
            { name: 'Admins', value: 5, color: '#94a3b8' },
          ]} size={160} /></div>
        </Card>
      </div>

      {pending > 0 && (
        <div className="flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50/60 p-5 sm:flex-row sm:items-center dark:border-amber-900/50 dark:bg-amber-950/20">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-900/40"><Clock className="h-5 w-5" /></span>
          <div className="flex-1"><p className="font-semibold text-amber-900 dark:text-amber-200">{pending} courses awaiting review</p><p className="mt-0.5 text-sm text-amber-700 dark:text-amber-400">New courses are waiting for your approval before going live.</p></div>
          <Link to="/admin/courses"><Button size="sm" variant="outline">Review courses <ArrowRight className="ml-1 h-4 w-4" /></Button></Link>
        </div>
      )}

      <section>
        <SectionHeading title="Recent activity" description="Latest events across the platform" action={<Link to="/admin/logs" className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 dark:text-brand-400">View all <ArrowRight className="h-4 w-4" /></Link>} />
        <Card>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {logs.slice(0, 6).map((log) => (
              <div key={log.id} className="flex items-center gap-3 px-6 py-3.5">
                <Avatar name={log.user} color={log.avatarColor} size="sm" />
                <div className="min-w-0 flex-1"><p className="truncate text-sm text-slate-600 dark:text-slate-300"><span className="font-medium text-slate-900 dark:text-white">{log.user}</span> {log.action} <span className="font-medium text-slate-700 dark:text-slate-200">{log.target}</span></p><p className="text-xs text-slate-400">{log.ip}</p></div>
                <Badge variant={logCategoryVariant[log.category]}>{log.category}</Badge>
                <span className="hidden w-20 text-right text-xs text-slate-400 sm:block">{timeAgo(log.timestamp)}</span>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <Card>
        <CardHeader className="flex-row items-center justify-between"><div><CardTitle>Quick actions</CardTitle><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Common administrative tasks</p></div><Activity className="h-5 w-5 text-slate-400" /></CardHeader>
        <div className="grid gap-3 p-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Manage users', to: '/admin/users', icon: Users, desc: 'View and moderate accounts' },
            { label: 'Review courses', to: '/admin/courses', icon: BookOpen, desc: 'Approve new submissions' },
            { label: 'Instructors', to: '/admin/instructors', icon: GraduationCap, desc: 'Manage instructor accounts' },
            { label: 'Activity logs', to: '/admin/logs', icon: Activity, desc: 'Audit platform events' },
          ].map((a) => {
            const Icon = a.icon;
            return <Link key={a.label} to={a.to} className="group rounded-xl border border-slate-200 p-4 transition hover:border-brand-300 hover:shadow-card dark:border-slate-800 dark:hover:border-brand-800"><Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" /><p className="mt-3 text-sm font-medium text-slate-900 dark:text-white">{a.label}</p><p className="mt-0.5 text-xs text-slate-400">{a.desc}</p><span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-brand-600 opacity-0 transition group-hover:opacity-100 dark:text-brand-400">Open <ArrowRight className="h-3 w-3" /></span></Link>;
          })}
        </div>
      </Card>
    </div>
  );
}
