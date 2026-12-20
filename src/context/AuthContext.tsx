import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { User } from '@/types';
import { authService } from '@/lib/auth';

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
const SESSION_FLAG = 'courseflow-session';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem(SESSION_FLAG)) {
      setIsLoading(false);
      return;
    }
    let active = true;
    authService.me()
      .then((restored) => { if (active) setUser(restored); })
      .catch(() => {
        localStorage.removeItem(SESSION_FLAG);
        if (active) setUser(null);
      })
      .finally(() => { if (active) setIsLoading(false); });
    return () => { active = false; };
  }, []);

  const login = async (email: string, password: string) => {
    const next = await authService.login(email, password);
    localStorage.setItem(SESSION_FLAG, '1');
    setUser(next);
    return next;
  };

  const register = async ({ name, email, password, role }: { name: string; email: string; password: string; role: 'student' | 'instructor' }) => {
    const next = await authService.register(name, email, password, role);
    localStorage.setItem(SESSION_FLAG, '1');
    setUser(next);
    return next;
  };

  const logout = async () => {
    try { await authService.logout(); } catch { /* clear locally regardless */ }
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
