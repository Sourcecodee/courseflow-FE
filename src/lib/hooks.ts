import { useQuery } from '@tanstack/react-query';
import { api } from './mockApi';

export const queryKeys = {
  courses: ['courses'] as const,
  course: (id: string) => ['courses', id] as const,
  enrollments: ['enrollments'] as const,
  assignments: ['assignments'] as const,
  quizzes: ['quizzes'] as const,
  certificates: ['certificates'] as const,
  users: ['users'] as const,
  instructors: ['instructors'] as const,
  activityLogs: ['activity-logs'] as const,
};

export const useCourses = () => useQuery({ queryKey: queryKeys.courses, queryFn: api.getCourses });

export const useCourse = (id: string) =>
  useQuery({ queryKey: queryKeys.course(id), queryFn: () => api.getCourse(id), enabled: !!id });

export const useEnrollments = () => useQuery({ queryKey: queryKeys.enrollments, queryFn: api.getEnrollments });

export const useAssignments = () => useQuery({ queryKey: queryKeys.assignments, queryFn: api.getAssignments });

export const useQuizzes = () => useQuery({ queryKey: queryKeys.quizzes, queryFn: api.getQuizzes });

export const useCertificates = () => useQuery({ queryKey: queryKeys.certificates, queryFn: api.getCertificates });

export const useUsers = () => useQuery({ queryKey: queryKeys.users, queryFn: api.getUsers });

export const useInstructors = () => useQuery({ queryKey: queryKeys.instructors, queryFn: api.getInstructors });

export const useActivityLogs = () => useQuery({ queryKey: queryKeys.activityLogs, queryFn: api.getActivityLogs });
