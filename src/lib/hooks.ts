import { useQuery } from '@tanstack/react-query';
import { endpoints } from './endpoints';

export const queryKeys = {
  courses: ['courses'] as const,
  course: (id: string) => ['courses', id] as const,
  lessons: (courseId: string) => ['lessons', courseId] as const,
  enrollments: ['enrollments'] as const,
  assignments: ['assignments'] as const,
  quizzes: ['quizzes'] as const,
  certificates: ['certificates'] as const,
  users: ['users'] as const,
  instructors: ['instructors'] as const,
  activityLogs: ['activity-logs'] as const,
  analytics: ['analytics'] as const,
  categories: ['categories'] as const,
  notifications: ['app-notifications'] as const,
  reviews: (courseId: string) => ['reviews', courseId] as const,
  quiz: (id: string) => ['quiz', id] as const,
};

export const useCategories = () => useQuery({ queryKey: queryKeys.categories, queryFn: endpoints.getCategories });
export const useAppNotifications = () => useQuery({ queryKey: queryKeys.notifications, queryFn: endpoints.getAppNotifications });
export const useCourseReviews = (courseId: string) => useQuery({ queryKey: queryKeys.reviews(courseId), queryFn: () => endpoints.getCourseReviews(courseId), enabled: !!courseId });
export const useQuizDetail = (id: string) => useQuery({ queryKey: queryKeys.quiz(id), queryFn: () => endpoints.getQuizDetail(id), enabled: !!id });

export const useCourses = () => useQuery({ queryKey: queryKeys.courses, queryFn: endpoints.getCourses });
export const useCourse = (id: string) => useQuery({ queryKey: queryKeys.course(id), queryFn: () => endpoints.getCourse(id), enabled: !!id });
export const useLessons = (courseId: string) => useQuery({ queryKey: queryKeys.lessons(courseId), queryFn: () => endpoints.getLessons(courseId), enabled: !!courseId });
export const useEnrollments = () => useQuery({ queryKey: queryKeys.enrollments, queryFn: endpoints.getEnrollments });
export const useAssignments = () => useQuery({ queryKey: queryKeys.assignments, queryFn: endpoints.getAssignments });
export const useQuizzes = () => useQuery({ queryKey: queryKeys.quizzes, queryFn: endpoints.getQuizzes });
export const useCertificates = () => useQuery({ queryKey: queryKeys.certificates, queryFn: endpoints.getCertificates });
export const useUsers = () => useQuery({ queryKey: queryKeys.users, queryFn: endpoints.getUsers });
export const useInstructors = () => useQuery({ queryKey: queryKeys.instructors, queryFn: endpoints.getInstructors });
export const useActivityLogs = () => useQuery({ queryKey: queryKeys.activityLogs, queryFn: endpoints.getActivityLogs });
export const useAnalytics = () => useQuery({ queryKey: queryKeys.analytics, queryFn: endpoints.getAnalytics });
