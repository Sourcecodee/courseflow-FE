import { useMemo, useState } from 'react';
import { MoreHorizontal, UserX, UserCheck, Mail, Shield, Users, Download, Eye } from '@/components/icons';
import { useUsers } from '@/lib/hooks';
import { useNotifications } from '@/context/NotificationContext';
import { useConfirm } from '@/context/ConfirmContext';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { Avatar } from '@/components/ui/Avatar';
import { Tabs } from '@/components/ui/Tabs';
import { Table, THead, Th, TBody, Tr, Td } from '@/components/ui/Table';
import { Dropdown } from '@/components/ui/Dropdown';
import { Modal } from '@/components/ui/Modal';
import { Pagination } from '@/components/ui/Pagination';
import { SkeletonTable } from '@/components/ui/Skeleton';
import { formatDate, maskId } from '@/lib/utils';
import { roleLabels } from '@/lib/navigation';
import type { User } from '@/types';

export default function UserManagement() {
  const { data: users = [], isPending, isError, refetch } = useUsers();
  const { success } = useNotifications();
  const confirm = useConfirm();
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('all');
  const [tab, setTab] = useState('all');
  const [selected, setSelected] = useState<User | null>(null);
  const [page, setPage] = useState(1);
  const perPage = 8;

  const filtered = useMemo(() => users.filter((u) => {
    const matchQ = `${u.name} ${u.email}`.toLowerCase().includes(query.toLowerCase());
    return matchQ && (role === 'all' || u.role === role) && (tab === 'all' || u.status === tab);
  }), [users, query, role, tab]);
  const pageData = filtered.slice((page - 1) * perPage, page * perPage);

  const toggleStatus = async (u: User) => {
    const suspending = u.status === 'active';
    const ok = await confirm({
      title: suspending ? 'Suspend user?' : 'Reactivate user?',
      description: suspending ? `${u.name} will lose access until you reactivate the account.` : `${u.name} will regain access to CourseFlow.`,
      confirmLabel: suspending ? 'Suspend' : 'Reactivate',
      variant: suspending ? 'danger' : 'primary',
    });
    if (ok) success(suspending ? 'User suspended' : 'User reactivated', `${u.name}'s account is now ${suspending ? 'suspended' : 'active'}.`);
  };

  if (isPending) return <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"><SkeletonTable rows={8} /></div>;
  if (isError) return <ErrorState onRetry={refetch} />;

  return (
    <div className="space-y-6">
      <PageHeader title="User management" description="View and manage every account on the platform." actions={<Button variant="outline" leftIcon={<Download className="h-4 w-4" />} onClick={() => success('Export started', 'User data is being exported.')}>Export users</Button>} />

      <div className="grid gap-4 sm:grid-cols-4">
        <Card className="p-5"><p className="text-2xl font-semibold text-slate-900 dark:text-white">{users.length}</p><p className="text-xs text-slate-500">Total users</p></Card>
        <Card className="p-5"><p className="text-2xl font-semibold text-slate-900 dark:text-white">{users.filter((u) => u.role === 'student').length}</p><p className="text-xs text-slate-500">Students</p></Card>
        <Card className="p-5"><p className="text-2xl font-semibold text-slate-900 dark:text-white">{users.filter((u) => u.role === 'instructor').length}</p><p className="text-xs text-slate-500">Instructors</p></Card>
        <Card className="p-5"><p className="text-2xl font-semibold text-rose-600 dark:text-rose-400">{users.filter((u) => u.status === 'suspended').length}</p><p className="text-xs text-slate-500">Suspended</p></Card>
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <Tabs items={[{ id: 'all', label: 'All', count: users.length }, { id: 'active', label: 'Active', count: users.filter((u) => u.status === 'active').length }, { id: 'suspended', label: 'Suspended', count: users.filter((u) => u.status === 'suspended').length }]} active={tab} onChange={(t) => { setTab(t); setPage(1); }} className="border-0" />
          <div className="flex gap-2"><Input placeholder="Search users…" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} className="w-full sm:w-56" /><div className="w-36"><Select value={role} onChange={(e) => setRole(e.target.value)} options={[{ value: 'all', label: 'All roles' }, { value: 'student', label: 'Students' }, { value: 'instructor', label: 'Instructors' }, { value: 'admin', label: 'Admins' }]} /></div></div>
        </div>
        <Table>
          <THead><Th>User</Th><Th>Role</Th><Th>Status</Th><Th>Joined</Th><Th /></THead>
          <TBody>
            {pageData.map((u) => (
              <Tr key={u.id}>
                <Td><div className="flex items-center gap-3"><Avatar name={u.name} color={u.avatarColor} size="sm" /><div><p className="font-medium text-slate-900 dark:text-white">{u.name}</p><p className="text-xs text-slate-400">{u.email}</p></div></div></Td>
                <Td><Badge variant={u.role === 'admin' ? 'brand' : u.role === 'instructor' ? 'info' : 'neutral'}>{roleLabels[u.role]}</Badge></Td>
                <Td><Badge variant={u.status === 'active' ? 'success' : 'danger'} dot>{u.status}</Badge></Td>
                <Td className="text-slate-400">{formatDate(u.joinedAt ?? '')}</Td>
                <Td>
                  <Dropdown trigger={<button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"><MoreHorizontal className="h-4 w-4" /></button>} items={[
                    { label: 'View details', icon: <Eye className="h-4 w-4" />, onClick: () => setSelected(u) },
                    { label: 'Send email', icon: <Mail className="h-4 w-4" />, onClick: () => success('Email sent', `Message sent to ${u.email}.`) },
                    { label: u.status === 'active' ? 'Suspend user' : 'Reactivate user', icon: u.status === 'active' ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />, danger: u.status === 'active', divider: true, onClick: () => toggleStatus(u) },
                  ]} />
                </Td>
              </Tr>
            ))}
          </TBody>
        </Table>
        <Pagination page={page} totalPages={Math.max(1, Math.ceil(filtered.length / perPage))} onPageChange={setPage} total={filtered.length} perPage={perPage} />
      </Card>

      <Modal open={!!selected} onClose={() => setSelected(null)} title="User details" footer={<><Button variant="outline" onClick={() => setSelected(null)}>Close</Button><Button leftIcon={<Mail className="h-4 w-4" />}>Send email</Button></>}>
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-4"><Avatar name={selected.name} color={selected.avatarColor} size="xl" /><div><h3 className="text-lg font-semibold text-slate-900 dark:text-white">{selected.name}</h3><p className="text-sm text-slate-500">{selected.email}</p><div className="mt-2 flex gap-2"><Badge variant="brand"><Shield className="h-3 w-3" /> {roleLabels[selected.role]}</Badge><Badge variant={selected.status === 'active' ? 'success' : 'danger'}>{selected.status}</Badge></div></div></div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800"><p className="text-xs text-slate-400">User ID</p><p className="mt-1 font-mono text-sm text-slate-700 dark:text-slate-300">{maskId(selected.id)}</p></div>
              <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800"><p className="text-xs text-slate-400">Joined</p><p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{formatDate(selected.joinedAt ?? '')}</p></div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-slate-50 p-3 text-sm text-slate-500 dark:bg-slate-800/50"><Users className="h-4 w-4" /> Account status: {selected.status}</div>
          </div>
        )}
      </Modal>
    </div>
  );
}
