import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Menu, Moon, Search, Sun, LogOut, User as UserIcon, Settings, ChevronDown } from '@/components/icons';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Dropdown } from '@/components/ui/Dropdown';
import { roleLabels } from '@/lib/navigation';

const sampleNotifications = [
  { title: 'New assignment due', body: 'Build a responsive portfolio is due in 3 days.', color: 'bg-amber-500' },
  { title: 'Course progress', body: 'You completed 68% of React Bootcamp.', color: 'bg-brand-500' },
  { title: 'New message from Sarah', body: 'Feedback on your design project is ready.', color: 'bg-emerald-500' },
];

export function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  if (!user) return null;

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/discover${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200/80 bg-white/80 px-4 backdrop-blur-xl sm:px-6 dark:border-slate-800 dark:bg-slate-900/80">
      <button onClick={onMenuClick} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800" aria-label="Open menu">
        <Menu className="h-5 w-5" />
      </button>

      <form onSubmit={onSearch} className="relative hidden max-w-md flex-1 sm:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search courses, lessons…"
          className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50/80 pl-9 pr-14 text-sm outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-800/60 dark:focus:bg-slate-900"
        />
        <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-400 dark:border-slate-700 dark:bg-slate-800">⌘ K</kbd>
      </form>

      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
        </button>

        <Dropdown
          trigger={
            <button className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white" title="Notifications">
              <Bell className="h-[18px] w-[18px]" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
            </button>
          }
          items={[
            { label: '', separatorOnly: true },
            ...sampleNotifications.map((n) => ({ label: n.title, icon: <span className={`h-2 w-2 rounded-full ${n.color}`} /> })),
            { label: '', separatorOnly: true },
          ]}
          className="hidden sm:block"
        />

        <div className="mx-1 hidden h-6 w-px bg-slate-200 sm:block dark:bg-slate-700" />

        <Dropdown
          trigger={
            <button className="flex items-center gap-2 rounded-lg p-1 pr-2 transition hover:bg-slate-100 dark:hover:bg-slate-800">
              <Avatar name={user.name} color={user.avatarColor} size="sm" />
              <span className="hidden text-sm font-medium text-slate-700 sm:block dark:text-slate-200">{user.name.split(' ')[0]}</span>
              <ChevronDown className="hidden h-3.5 w-3.5 text-slate-400 sm:block" />
            </button>
          }
          items={[
            { label: roleLabels[user.role], icon: <Badge variant="brand" className="px-1.5 py-0 text-[10px]">{user.role}</Badge> },
            { label: 'My profile', icon: <UserIcon className="h-4 w-4" />, onClick: () => navigate('/profile') },
            { label: 'Settings', icon: <Settings className="h-4 w-4" />, onClick: () => navigate('/settings') },
            { label: 'Sign out', icon: <LogOut className="h-4 w-4" />, danger: true, divider: true, onClick: () => { void logout(); } },
          ]}
        />
      </div>
    </header>
  );
}
