import type { Role, User } from '@/types';
import { apiRequest } from './api';

/* -------------------------------------------------------------------------- */
/*  Backend shapes                                                             */
/* -------------------------------------------------------------------------- */

export interface ApiUser {
  _id: string;
  uuid?: string;
  fName: string;
  email: string;
  age?: number;
  role?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  user: ApiUser;
}

/* -------------------------------------------------------------------------- */
/*  Mapping                                                                    */
/* -------------------------------------------------------------------------- */

const avatarColors = ['#EC6136', '#D98A1E', '#7FAF72', '#57968D', '#E88A6C', '#EFA62E'];

function normalizeRole(role?: string): Role {
  if (role === 'admin') return 'admin';
  if (role === 'instructor') return 'instructor';
  return 'student';
}

export function mapUser(apiUser: ApiUser): User {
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

/* -------------------------------------------------------------------------- */
/*  Authentication service — the single frontend entry point for auth calls   */
/* -------------------------------------------------------------------------- */

export const authService = {
  login: async (email: string, password: string): Promise<User> => {
    const { user } = await apiRequest<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    return mapUser(user);
  },

  register: async (fName: string, email: string, password: string, role: 'student' | 'instructor'): Promise<User> => {
    await apiRequest<AuthResponse>('/auth', {
      method: 'POST',
      body: JSON.stringify({ fName, email, password, role }),
    });
    // Registration does not open a session on the API, so sign in immediately.
    return authService.login(email, password);
  },

  me: async (): Promise<User> => {
    const { user } = await apiRequest<AuthResponse>('/auth/me');
    return mapUser(user);
  },

  logout: async (): Promise<void> => {
    await apiRequest<{ success: boolean; message: string }>('/auth/logout', { method: 'POST' });
  },

  forgotPassword: (email: string) =>
    apiRequest<{ success: boolean; message: string; devToken?: string }>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),

  resetPassword: (token: string, password: string) =>
    apiRequest<{ success: boolean; message: string }>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, password }),
    }),
};
