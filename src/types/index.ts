export type Role = 'student' | 'instructor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarColor: string;
  title?: string;
  bio?: string;
  joinedAt?: string;
  status?: 'active' | 'suspended';
}

export interface Instructor {
  id: string;
  name: string;
  title: string;
  avatarColor: string;
  rating: number;
  students: number;
  courses: number;
}

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type CourseStatus = 'published' | 'draft' | 'pending' | 'archived';

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'article' | 'quiz';
  preview?: boolean;
  completed?: boolean;
}

export interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  level: CourseLevel;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  students: number;
  lessons: number;
  duration: string;
  gradient: string;
  icon: string;
  tags: string[];
  status: CourseStatus;
  instructor: Instructor;
  updatedAt: string;
  bestseller?: boolean;
  curriculum?: Section[];
  whatYouLearn?: string[];
  requirements?: string[];
}

export interface Enrollment {
  id: string;
  courseId: string;
  progress: number;
  completedLessons: number;
  totalLessons: number;
  enrolledAt: string;
  lastAccessed: string;
  certificateEarned?: boolean;
}

export type AssignmentStatus = 'pending' | 'submitted' | 'graded' | 'overdue';

export interface Assignment {
  id: string;
  title: string;
  courseId: string;
  dueDate: string;
  status: AssignmentStatus;
  points?: number;
  grade?: number;
  description: string;
}

export interface Quiz {
  id: string;
  title: string;
  courseId: string;
  questions: number;
  duration: string;
  attempts: number;
  bestScore?: number;
  status: 'not_started' | 'in_progress' | 'completed';
}

export interface Certificate {
  id: string;
  courseId: string;
  issuedAt: string;
  credentialId: string;
  grade: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  avatarColor: string;
  action: string;
  target: string;
  category: 'auth' | 'course' | 'user' | 'system' | 'payment';
  ip: string;
  timestamp: string;
}

export interface AnalyticsPoint {
  label: string;
  value: number;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message?: string;
  duration?: number;
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
  badge?: string;
}
