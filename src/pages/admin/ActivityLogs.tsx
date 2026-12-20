import { useMemo, useState } from 'react';
import { Search, ScrollText, Download, ShieldCheck, Clock, Globe2 } from '@/components/icons';
import { useActivityLogs } from '@/lib/hooks';
import { useNotifications } from '@/context/NotificationContext';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table';
import { Pagination } from '@/components/ui/Pagination';
import { SkeletonTable } from '@/components/ui/Skeleton';
import { formatDate, timeAgo } from '@/lib/utils';
import type { ActivityLog } from '@/types';

const variantMap: Record<ActivityLog['category'], 'info' | 'brand' | 'warning' | 'neutral' | 'success'> = {
  auth: 'info', course: 'brand', user: 'warning', system: 'neutral', payment: 'success',
};

export default function ActivityLogs() {
  const { data: logs = [], isPending, isError, refetch } = useActivityLogs();
  const { success } = useNotifications();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [page, setPage] = useState(1);
  const perPage = 8;

  const filtered = useMemo(() => logs.filter((l) => {
    const matchQ = `${l.user} ${l.action} ${l.target}`.toLowerCase().includes(query.toLowerCase());
    return matchQ && (category === 'all' || l.category === category);
  }), [logs, query, category]);
  const pageData = filtered.slice((page - 1) * perPage, page * perPage);

  if (isPending) return <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"><SkeletonTable rows={8} /></div>;
  if (isError) return <ErrorState onRetry={refetch} />;

  return (
    <div className="space-y-6">
      <PageHeader title="Activity logs" description="Audit trail of all events across the platform." actions={<Button variant="outline" leftIcon={<Download className="h-4 w-4" />} onClick={() => success('Export started', 'Activity logs are being exported.')}>Export logs</Button>} />

      <div className="grid gap-4 sm:grid-cols-4">
        <Card className="p-5"><div className="flex items-center justify-between"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{logs.length}</p><p className="text-xs text-slate-500">Total events</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400"><ScrollText className="h-5 w-5" /></span></div></Card>
        <Card className="p-5"><div className="flex items-center justify-between"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{logs.filter((l) => l.category === 'auth').length}</p><p className="text-xs text-slate-500">Authentication</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/50 dark:text-sky-400"><ShieldCheck className="h-5 w-5" /></span></div></Card>
        <Card className="p-5"><div className="flex items-center justify-between"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{logs.filter((l) => l.category === 'course').length}</p><p className="text-xs text-slate-500">Course events</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400"><ScrollText className="h-5 w-5" /></span></div></Card>
        <Card className="p-5"><div className="flex items-center justify-between"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{logs.filter((l) => l.category === 'payment').length}</p><p className="text-xs text-slate-500">Payments</p></div><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400"><Clock className="h-5 w-5" /></span></div></Card>
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <Input placeholder="Search logs…" icon={<Search className="h-4 w-4" />} value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} className="flex-1" />
          <div className="w-full sm:w-48"><Select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} options={[{ value: 'all', label: 'All categories' }, { value: 'auth', label: 'Authentication' }, { value: 'course', label: 'Courses' }, { value: 'user', label: 'Users' }, { value: 'system', label: 'System' }, { value: 'payment', label: 'Payments' }]} /></div>
        </div>
        <Table>
          <THead><Th>User</Th><Th>Event</Th><Th>Category</Th><Th>IP address</Th><Th>Timestamp</Th></THead>
          <TBody>
            {pageData.map((l) => (
              <Tr key={l.id}>
                <Td><div className="flex items-center gap-3"><Avatar name={l.user} color={l.avatarColor} size="sm" /><span className="font-medium text-slate-900 dark:text-white">{l.user}</span></div></Td>
                <Td><span className="text-slate-600 dark:text-slate-300">{l.action} <span className="font-medium text-slate-800 dark:text-slate-200">{l.target}</span></span></Td>
                <Td><Badge variant={variantMap[l.category]}>{l.category}</Badge></Td>
                <Td><span className="flex items-center gap-1.5 font-mono text-xs text-slate-500"><Globe2 className="h-3.5 w-3.5" /> {l.ip}</span></Td>
                <Td><div><p className="text-slate-600 dark:text-slate-300">{timeAgo(l.timestamp)}</p><p className="text-xs text-slate-400">{formatDate(l.timestamp)}</p></div></Td>
              </Tr>
            ))}
          </TBody>
        </Table>
        <Pagination page={page} totalPages={Math.max(1, Math.ceil(filtered.length / perPage))} onPageChange={setPage} total={filtered.length} perPage={perPage} />
      </Card>
    </div>
  );
}
