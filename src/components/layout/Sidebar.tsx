import { NavLink, Link } from 'react-router-dom';
import { GraduationCap, Sparkles, LogOut, ChevronRight, Plus } from '@/components/icons';
import type { Role } from '@/types';
import { navigation, roleLabels } from '@/lib/navigation';
import { navIcons } from '@/lib/navIcons';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';

function NavSection({ items, label }: { items: typeof navigation[Role]['main']; label?: string }) {
  return (
    <div className="space-y-1">
      {label && <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-600">{label}</p>}
      {items.map((item) => {
        const Icon = navIcons[item.icon] ?? GraduationCap;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/dashboard'}
            className={({ isActive }) => cn(
              'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
              isActive
                ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white',
            )}
          >
            {({ isActive }) => (
              <>
                <Icon className={cn('h-[18px] w-[18px] shrink-0', isActive ? 'text-brand-600 dark:text-brand-400' : 'text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200')} />
                <span className="flex-1">{item.label}</span>
                {item.badge && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-semibold text-white">{item.badge}</span>}
                {isActive && <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />}
              </>
            )}
          </NavLink>
        );
      })}
    </div>
  );
}

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { user, logout } = useAuth();
  if (!user) return null;
  const nav = navigation[user.role];

  return (
    <div className="flex h-full flex-col bg-white dark:bg-slate-900">
      <div className="flex h-16 items-center gap-2.5 px-5">
        <Link to="/dashboard" onClick={onNavigate} className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="text-[17px] font-bold tracking-tight text-slate-900 dark:text-white">Course<span className="text-brand-600 dark:text-brand-400">Flow</span></span>
        </Link>
      </div>

      {user.role === 'instructor' && (
        <div className="mx-4 mb-4">
          <Link
            to="/instructor/courses/new"
            onClick={onNavigate}
            className="flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-3 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-brand-700"
          >
            <Plus className="h-4 w-4" /> Create new course
          </Link>
        </div>
      )}

      <nav className="flex-1 space-y-7 overflow-y-auto scrollbar-thin px-4 py-2">
        <NavSection items={nav.main} label="Workspace" />
        <NavSection items={nav.secondary} label="Preferences" />
      </nav>

      <div className="m-4 rounded-xl bg-gradient-to-br from-brand-50 to-clay-50 p-4 dark:from-brand-950/50 dark:to-clay-950/20">
        <div className="flex items-center gap-2 text-brand-700 dark:text-brand-300">
          <Sparkles className="h-4 w-4" />
          <span className="text-xs font-semibold">Pro tip</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Learn a little every day. Consistency beats intensity.
        </p>
        <Link to="/discover" onClick={onNavigate} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:gap-2 dark:text-brand-400">
          Explore courses <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="border-t border-slate-100 p-3 dark:border-slate-800">
        <div className="flex items-center gap-3 rounded-lg p-1.5">
          <Avatar name={user.name} color={user.avatarColor} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-800 dark:text-white">{user.name}</p>
            <Badge variant="brand" className="mt-0.5 px-1.5 py-0 text-[10px]">{roleLabels[user.role]}</Badge>
          </div>
          <button onClick={() => void logout()} className="rounded-md p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-800" title="Sign out">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
