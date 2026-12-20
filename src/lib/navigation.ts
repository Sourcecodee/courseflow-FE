import type { NavItem, Role } from '@/types';

export const navigation: Record<Role, { main: NavItem[]; secondary: NavItem[] }> = {
  student: {
    main: [
      { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
      { label: 'Discover', path: '/discover', icon: 'Compass' },
      { label: 'My Learning', path: '/my-learning', icon: 'BookOpen' },
      { label: 'Assignments', path: '/assignments', icon: 'ClipboardList', badge: '2' },
      { label: 'Quizzes', path: '/quizzes', icon: 'CircleHelp' },
      { label: 'Certificates', path: '/certificates', icon: 'Award' },
    ],
    secondary: [
      { label: 'Settings', path: '/settings', icon: 'Settings' },
    ],
  },
  instructor: {
    main: [
      { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
      { label: 'My Courses', path: '/instructor/courses', icon: 'BookOpen' },
      { label: 'Students', path: '/instructor/students', icon: 'Users' },
      { label: 'Analytics', path: '/instructor/analytics', icon: 'ChartNoAxesCombined' },
    ],
    secondary: [
      { label: 'Settings', path: '/settings', icon: 'Settings' },
    ],
  },
  admin: {
    main: [
      { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
      { label: 'Users', path: '/admin/users', icon: 'Users' },
      { label: 'Instructors', path: '/admin/instructors', icon: 'GraduationCap' },
      { label: 'Courses', path: '/admin/courses', icon: 'BookOpen' },
      { label: 'Activity Logs', path: '/admin/logs', icon: 'ScrollText' },
    ],
    secondary: [
      { label: 'Settings', path: '/settings', icon: 'Settings' },
    ],
  },
};

export const roleLabels: Record<Role, string> = {
  student: 'Student',
  instructor: 'Instructor',
  admin: 'Administrator',
};

export const roleHome: Record<Role, string> = {
  student: '/dashboard',
  instructor: '/dashboard',
  admin: '/dashboard',
};
