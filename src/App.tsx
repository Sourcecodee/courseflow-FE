import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { AppLayout } from '@/components/layout/AppLayout';
import type { Role } from '@/types';

import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';
import ForgotPassword from '@/pages/auth/ForgotPassword';
import ResetPassword from '@/pages/auth/ResetPassword';

import StudentDashboard from '@/pages/student/Dashboard';
import Discover from '@/pages/student/Discover';
import CourseDetails from '@/pages/student/CourseDetails';
import Learning from '@/pages/student/Learning';
import MyLearning from '@/pages/student/MyLearning';
import Assignments from '@/pages/student/Assignments';
import Quizzes from '@/pages/student/Quizzes';
import Certificates from '@/pages/student/Certificates';

import InstructorDashboard from '@/pages/instructor/InstructorDashboard';
import CourseManagement from '@/pages/instructor/CourseManagement';
import CourseEditor from '@/pages/instructor/CourseEditor';
import InstructorStudents from '@/pages/instructor/InstructorStudents';
import InstructorAnalytics from '@/pages/instructor/InstructorAnalytics';

import AdminDashboard from '@/pages/admin/AdminDashboard';
import UserManagement from '@/pages/admin/UserManagement';
import AdminCourses from '@/pages/admin/AdminCourses';
import InstructorManagement from '@/pages/admin/InstructorManagement';
import ActivityLogs from '@/pages/admin/ActivityLogs';

import Settings from '@/pages/Settings';
import Profile from '@/pages/Profile';
import NotFound from '@/pages/NotFound';

function FullPageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
        <p className="text-sm text-slate-500">Loading CourseFlow…</p>
      </div>
    </div>
  );
}

function RequireAuth() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <FullPageLoader />;
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function RequireRole({ role }: { role: Role }) {
  const { user } = useAuth();
  return user?.role === role ? <Outlet /> : <Navigate to="/dashboard" replace />;
}

function RoleDashboard() {
  const { user } = useAuth();
  if (user?.role === 'instructor') return <InstructorDashboard />;
  if (user?.role === 'admin') return <AdminDashboard />;
  return <StudentDashboard />;
}

function GuestOnly({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <FullPageLoader />;
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <>{children}</>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<GuestOnly><Login /></GuestOnly>} />
      <Route path="/register" element={<GuestOnly><Register /></GuestOnly>} />
      <Route path="/forgot-password" element={<GuestOnly><ForgotPassword /></GuestOnly>} />
      <Route path="/reset-password" element={<GuestOnly><ResetPassword /></GuestOnly>} />

      <Route element={<RequireAuth />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<RoleDashboard />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />

          {/* Student / shared learning experience */}
          <Route path="/discover" element={<Discover />} />
          <Route path="/course/:id" element={<CourseDetails />} />
          <Route path="/learn/:courseId" element={<Learning />} />
          <Route path="/my-learning" element={<MyLearning />} />
          <Route path="/assignments" element={<Assignments />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/certificates" element={<Certificates />} />

          {/* Instructor */}
          <Route element={<RequireRole role="instructor" />}>
            <Route path="/instructor/courses" element={<CourseManagement />} />
            <Route path="/instructor/courses/new" element={<CourseEditor />} />
            <Route path="/instructor/courses/:id/edit" element={<CourseEditor />} />
            <Route path="/instructor/students" element={<InstructorStudents />} />
            <Route path="/instructor/analytics" element={<InstructorAnalytics />} />
          </Route>

          {/* Administrator */}
          <Route element={<RequireRole role="admin" />}>
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/courses" element={<AdminCourses />} />
            <Route path="/admin/instructors" element={<InstructorManagement />} />
            <Route path="/admin/logs" element={<ActivityLogs />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
