import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Role, User } from '@/types';
import { authApi, type ApiUser } from '@/lib/api';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (data: { name: string; email: string; password: string; role: 'student' | 'instructor' }) => Promise<User>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const avatarColors = ['#6366f1', '#8b5cf6', '#0ea5e9', '#ec4899', '#14b8a6', '#f59e0b'];
const SESSION_FLAG = 'courseflow-session';

function normalizeRole(role?: string): Role {
  if (role === 'admin') return 'admin';
  if (role === 'instructor') return 'instructor';
  return 'student';
}

function mapUser(apiUser: ApiUser): User {
  const id = apiUser._id ?? 'unknown';
  let hash = 0;
  for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  const role = normalizeRole(apiUser.role);
  return {
    id,
    name: apiUser.fName,
    email: apiUser.email,
    role,
    avatarColor: avatarColors[hash % avatarColors.length],
    title: role === 'admin' ? 'Platform Administrator' : role === 'instructor' ? 'Course Instructor' : 'Lifelong learner',
    joinedAt: apiUser.createdAt?.slice(0, 10) ?? new Date().toISOString().slice(0, 10),
    status: 'active',
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem(SESSION_FLAG)) {
      setIsLoading(false);
      return;
    }
    let active = true;
    authApi.me()
      .then(({ user: apiUser }) => { if (active) setUser(mapUser(apiUser)); })
      .catch(() => {
        localStorage.removeItem(SESSION_FLAG);
        if (active) setUser(null);
      })
      .finally(() => { if (active) setIsLoading(false); });
    return () => { active = false; };
  }, []);

  const login = async (email: string, password: string) => {
    const { user: apiUser } = await authApi.login(email, password);
    const next = mapUser(apiUser);
    localStorage.setItem(SESSION_FLAG, '1');
    setUser(next);
    return next;
  };

  const register = async ({ name, email, password, role }: { name: string; email: string; password: string; role: 'student' | 'instructor' }) => {
    await authApi.register(name, email, password, role);
    return login(email, password);
  };

  const logout = async () => {
    try { await authApi.logout(); } catch { /* clear locally regardless */ }
    localStorage.removeItem(SESSION_FLAG);
    setUser(null);
  };

  const updateProfile = (data: Partial<User>) => {
    setUser((current) => (current ? { ...current, ...data } : current));
  };

  const value = useMemo(
    () => ({ user, isAuthenticated: !!user, isLoading, login, register, logout, updateProfile }),
    [user, isLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
