import { apiRequest } from './api';
import { timeAgo } from './utils';
import type {
  ActivityLog, Assignment, Certificate, Course, Enrollment, Instructor, Lesson, Quiz, Section, User,
} from '@/types';

/* ------------------------------- mappers -------------------------------- */

const courseDto = (d: any): Course => ({
  id: d._id,
  title: d.title,
  subtitle: d.subtitle || d.description,
  description: d.description,
  category: d.category ?? 'Development',
  level: d.level ?? 'Beginner',
  price: d.price,
  oldPrice: d.oldPrice,
  rating: d.rating ?? 0,
  reviews: d.reviews ?? 0,
  students: d.students ?? 0,
  lessons: d.lessonCount ?? 0,
  duration: d.durationLabel ?? '',
  gradient: d.gradient || 'linear-gradient(135deg, #D98A1E, #EC6136)',
  icon: d.icon ?? 'code',
  tags: d.tags ?? [],
  status: d.status ?? 'published',
  instructor: d.instructorData ?? { id: 'unknown', name: d.instructor, title: 'Instructor', avatarColor: '#D98A1E', rating: 4.9, students: 0, courses: 0 },
  updatedAt: (d.updatedAt ?? '').slice(0, 10),
  bestseller: !!d.bestseller,
  whatYouLearn: d.whatYouLearn ?? [],
  requirements: d.requirements ?? [],
});

/** Lesson enriched with the fields returned by the learning API. */
export interface ApiLesson extends Lesson {
  videoUrl?: string;
  description?: string;
  section?: string;
  resources?: Array<{ name: string; size: string }>;
}

const lessonDto = (d: any): ApiLesson => ({
  id: d.id,
  title: d.title,
  duration: d.duration,
  type: d.type,
  preview: !!d.preview,
  completed: !!d.completed,
  videoUrl: d.videoUrl,
  description: d.description,
  section: d.section,
  resources: d.resources ?? [],
});

const groupLessons = (lessons: ApiLesson[]): Section[] => {
  const sections = new Map<string, Section>();
  lessons.forEach((lesson) => {
    const name = lesson.section ?? 'Course content';
    if (!sections.has(name)) sections.set(name, { id: name, title: name, lessons: [] });
    sections.get(name)!.lessons.push(lesson);
  });
  return [...sections.values()];
};

const enrollmentDto = (d: any): Enrollment => ({
  id: d.id,
  courseId: d.courseId,
  progress: d.progress,
  completedLessons: d.completedLessons,
  totalLessons: d.totalLessons,
  enrolledAt: d.enrolledAt,
  lastAccessed: timeAgo(d.lastAccessed),
  certificateEarned: !!d.certificateEarned,
});

const assignmentDto = (d: any): Assignment => ({
  id: d.id,
  title: d.title,
  courseId: d.courseId,
  dueDate: d.dueDate,
  status: d.status,
  points: d.points,
  grade: d.grade ?? undefined,
  description: d.description ?? '',
});

const quizDto = (d: any): Quiz => ({
  id: d.id,
  title: d.title,
  courseId: d.courseId,
  questions: (d.questions ?? []).length,
  duration: d.duration,
  attempts: d.attempts ?? 0,
  bestScore: d.bestScore,
  status: d.status ?? 'not_started',
});

const certificateDto = (d: any): Certificate => ({
  id: d.id,
  courseId: d.courseId,
  issuedAt: d.issuedAt,
  credentialId: d.credentialId,
  grade: d.grade,
});

const logDto = (d: any): ActivityLog => ({
  id: d.id,
  user: d.user,
  avatarColor: d.avatarColor,
  action: d.action,
  target: d.target,
  category: d.category,
  ip: d.ip,
  timestamp: d.timestamp,
});

/* ------------------------------ endpoints -------------------------------- */

export const endpoints = {
  getCourses: async (): Promise<Course[]> => (await apiRequest<any[]>('/courses')).map(courseDto),

  getCourse: async (id: string): Promise<Course | undefined> => {
    const raw = await apiRequest<any>(`/courses/${id}`);
    if (!raw || raw.message) return undefined;
    const lessons = await endpoints.getLessons(id);
    return { ...courseDto(raw), curriculum: groupLessons(lessons) };
  },

  getLessons: async (courseId: string): Promise<ApiLesson[]> =>
    (await apiRequest<any[]>(`/courses/${courseId}/lessons`)).map(lessonDto) as ApiLesson[],

  getEnrollments: async (): Promise<Enrollment[]> =>
    (await apiRequest<any[]>('/enrollments')).map(enrollmentDto),

  getAssignments: async (): Promise<Assignment[]> =>
    (await apiRequest<any[]>('/assignments')).map(assignmentDto),

  getQuizzes: async (): Promise<Quiz[]> =>
    (await apiRequest<any[]>('/quizzes')).map(quizDto),

  getCertificates: async (): Promise<Certificate[]> =>
    (await apiRequest<any[]>('/certificates')).map(certificateDto),

  getUsers: async (): Promise<User[]> => apiRequest<User[]>('/users'),

  getInstructors: async (): Promise<Instructor[]> => apiRequest<Instructor[]>('/instructors'),

  getActivityLogs: async (): Promise<ActivityLog[]> =>
    (await apiRequest<any[]>('/activity-logs')).map(logDto),

  getCategories: async (): Promise<string[]> => apiRequest<string[]>('/categories'),

  getCourseReviews: async (id: string): Promise<unknown[]> => apiRequest<unknown[]>(`/courses/${id}/reviews`),

  getQuizDetail: async (id: string): Promise<{ id: string; title: string; duration: string; questions: Array<{ id: string; prompt: string; options: string[] }> }> =>
    apiRequest(`/quizzes/${id}`),

  getAppNotifications: async (): Promise<Array<{ id: string; title: string; body: string; tone: string }>> =>
    apiRequest('/notifications'),

  getAnalytics: async (): Promise<{
    courses: number; students: number; instructors: number; revenue: number; averageRating: number;
    revenueSeries: Array<{ label: string; value: number }>;
    enrollmentSeries: Array<{ label: string; value: number }>;
    weeklyActivity: Array<{ label: string; value: number }>;
    categoryBreakdown: Array<{ name: string; value: number; color: string }>;
  }> => apiRequest('/analytics'),

  enroll: (courseId: string) =>
    apiRequest<Enrollment>('/enrollments', { method: 'POST', body: JSON.stringify({ courseId }) }),

  submitAssignment: (id: string, content: string) =>
    apiRequest<{ success: boolean }>(`/assignments/${id}/submit`, { method: 'POST', body: JSON.stringify({ content }) }),

  attemptQuiz: (id: string, answers: string[]) =>
    apiRequest<{ score: number; correct: number; total: number }>(`/quizzes/${id}/attempt`, {
      method: 'POST', body: JSON.stringify({ answers }),
    }),

  completeLesson: (id: string) =>
    apiRequest<{ completed: boolean; completedLessons: number; totalLessons: number; progress: number }>(`/lessons/${id}/complete`, { method: 'PATCH' }),

  saveCourse: (course: Course) =>
    apiRequest<Course>(`/courses/${course.id}`, {
      method: 'PUT',
      body: JSON.stringify({
        title: course.title, description: course.description, subtitle: course.subtitle,
        instructor: course.instructor.name, duration: 600, price: course.price,
        category: course.category, level: course.level, rating: course.rating,
        reviews: course.reviews, students: course.students, durationLabel: course.duration,
        gradient: course.gradient, icon: course.icon, tags: course.tags, status: course.status,
        instructorData: course.instructor, whatYouLearn: course.whatYouLearn,
        requirements: course.requirements, bestseller: !!course.bestseller,
      }),
    }),
};
