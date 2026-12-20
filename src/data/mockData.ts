import type {
  ActivityLog,
  AnalyticsPoint,
  Assignment,
  Certificate,
  Course,
  Enrollment,
  Instructor,
  Quiz,
  User,
} from '@/types';

/* -------------------------------------------------------------------------- */
/*  People                                                                      */
/* -------------------------------------------------------------------------- */

export const instructors: Instructor[] = [
  { id: 'i1', name: 'Sarah Mitchell', title: 'Senior Product Designer', avatarColor: '#6366f1', rating: 4.9, students: 18420, courses: 12 },
  { id: 'i2', name: 'David Chen', title: 'Staff Engineer @ Vercel', avatarColor: '#0ea5e9', rating: 4.8, students: 24110, courses: 9 },
  { id: 'i3', name: 'Amara Okafor', title: 'Data Science Lead', avatarColor: '#8b5cf6', rating: 4.9, students: 12780, courses: 7 },
  { id: 'i4', name: 'James Rodriguez', title: 'Growth Marketing Expert', avatarColor: '#f59e0b', rating: 4.7, students: 9450, courses: 6 },
  { id: 'i5', name: 'Lena Fischer', title: 'Brand & Identity Designer', avatarColor: '#ec4899', rating: 4.8, students: 8320, courses: 5 },
  { id: 'i6', name: 'Michael Park', title: 'Cloud Solutions Architect', avatarColor: '#14b8a6', rating: 4.9, students: 15600, courses: 8 },
];

export const demoUsers: User[] = [
  { id: 'u1', name: 'Alex Johnson', email: 'alex@courseflow.io', role: 'student', avatarColor: '#6366f1', title: 'Lifelong learner', joinedAt: '2024-09-12', status: 'active' },
  { id: 'u2', name: 'Prof. Sarah Mitchell', email: 'sarah@courseflow.io', role: 'instructor', avatarColor: '#8b5cf6', title: 'Senior Product Designer', joinedAt: '2023-03-22', status: 'active' },
  { id: 'u3', name: 'Jordan Blake', email: 'admin@courseflow.io', role: 'admin', avatarColor: '#0f172a', title: 'Platform Administrator', joinedAt: '2022-11-05', status: 'active' },
];

/* -------------------------------------------------------------------------- */
/*  Categories                                                                  */
/* -------------------------------------------------------------------------- */

export const categories = [
  'All',
  'Development',
  'Design',
  'Data Science',
  'Business',
  'Marketing',
  'Cloud & DevOps',
  'Photography',
];

/* -------------------------------------------------------------------------- */
/*  Curriculum helper                                                           */
/* -------------------------------------------------------------------------- */

const lesson = (id: string, title: string, duration: string, type: 'video' | 'article' | 'quiz' = 'video', preview = false) => ({
  id,
  title,
  duration,
  type,
  preview,
});

const fullCurriculum = [
  {
    id: 's1',
    title: 'Getting started',
    lessons: [
      lesson('l1', 'Welcome to the course', '4:32', 'video', true),
      lesson('l2', 'What you will build', '6:15', 'video', true),
      lesson('l3', 'Setting up your environment', '9:48', 'article'),
    ],
  },
  {
    id: 's2',
    title: 'Core fundamentals',
    lessons: [
      lesson('l4', 'Understanding the fundamentals', '14:20'),
      lesson('l5', 'Working with components', '11:05'),
      lesson('l6', 'State and data flow', '16:42'),
      lesson('l7', 'Knowledge check', '8:00', 'quiz'),
    ],
  },
  {
    id: 's3',
    title: 'Building the project',
    lessons: [
      lesson('l8', 'Structuring the application', '12:30'),
      lesson('l9', 'Styling and polish', '18:10'),
      lesson('l10', 'Adding interactivity', '15:55'),
    ],
  },
  {
    id: 's4',
    title: 'Deployment & next steps',
    lessons: [
      lesson('l11', 'Testing your work', '10:25'),
      lesson('l12', 'Deploying to production', '13:40'),
      lesson('l13', 'Where to go from here', '5:12'),
    ],
  },
];

const whatYouLearn = [
  'Master the core concepts from first principles',
  'Build real-world, production-ready projects',
  'Apply industry best practices and patterns',
  'Debug and optimise your work with confidence',
  'Deploy your project and share it with the world',
];

const requirements = [
  'Basic computer literacy and curiosity',
  'A modern web browser and internet connection',
  'No prior experience required',
];

/* -------------------------------------------------------------------------- */
/*  Courses                                                                     */
/* -------------------------------------------------------------------------- */

const makeCourse = (c: Partial<Course> & Pick<Course, 'id' | 'title' | 'subtitle' | 'category' | 'gradient' | 'icon' | 'instructor'>): Course => ({
  description: c.description ?? `${c.subtitle} Learn through hands-on lessons, practical exercises and real-world projects designed to take you from curious to confident.`,
  level: 'Beginner',
  price: 49,
  rating: 4.8,
  reviews: 1240,
  students: 8420,
  lessons: 42,
  duration: '8h 24m',
  tags: [],
  status: 'published',
  updatedAt: '2025-01-18',
  curriculum: fullCurriculum,
  whatYouLearn,
  requirements,
  ...c,
} as Course);

export const courses: Course[] = [
  makeCourse({
    id: 'c1',
    title: 'Complete React Development Bootcamp',
    subtitle: 'Build modern, scalable web applications from scratch with React 18 and TypeScript.',
    category: 'Development',
    level: 'Beginner',
    price: 79,
    oldPrice: 149,
    rating: 4.9,
    reviews: 3842,
    students: 18420,
    lessons: 64,
    duration: '18h 32m',
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 45%, #818cf8 100%)',
    icon: 'code',
    tags: ['React', 'TypeScript', 'Frontend'],
    instructor: instructors[1],
    bestseller: true,
    updatedAt: '2025-02-10',
  }),
  makeCourse({
    id: 'c2',
    title: 'UI/UX Design Masterclass',
    subtitle: 'Design beautiful, intuitive products with a user-first mindset and Figma.',
    category: 'Design',
    level: 'Intermediate',
    price: 69,
    rating: 4.8,
    reviews: 2140,
    students: 12480,
    lessons: 48,
    duration: '12h 15m',
    gradient: 'linear-gradient(135deg, #db2777 0%, #ec4899 55%, #f472b6 100%)',
    icon: 'palette',
    tags: ['Figma', 'UI Design', 'UX Research'],
    instructor: instructors[0],
    bestseller: true,
    updatedAt: '2025-01-28',
  }),
  makeCourse({
    id: 'c3',
    title: 'Data Science with Python',
    subtitle: 'Turn raw data into insights with pandas, NumPy and machine learning.',
    category: 'Data Science',
    level: 'Intermediate',
    price: 89,
    oldPrice: 129,
    rating: 4.9,
    reviews: 1920,
    students: 9650,
    lessons: 56,
    duration: '16h 40m',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #8b5cf6 55%, #a78bfa 100%)',
    icon: 'chart',
    tags: ['Python', 'Pandas', 'Machine Learning'],
    instructor: instructors[2],
    updatedAt: '2025-02-02',
  }),
  makeCourse({
    id: 'c4',
    title: 'AWS Cloud Practitioner Essentials',
    subtitle: 'Master the fundamentals of AWS and prepare for your certification.',
    category: 'Cloud & DevOps',
    level: 'Beginner',
    price: 59,
    rating: 4.7,
    reviews: 1430,
    students: 11230,
    lessons: 38,
    duration: '9h 20m',
    gradient: 'linear-gradient(135deg, #ea580c 0%, #f97316 55%, #fb923c 100%)',
    icon: 'cloud',
    tags: ['AWS', 'Cloud', 'Certification'],
    instructor: instructors[5],
    updatedAt: '2025-01-15',
  }),
  makeCourse({
    id: 'c5',
    title: 'Digital Marketing Fundamentals',
    subtitle: 'Grow your brand with SEO, content strategy and paid campaigns.',
    category: 'Marketing',
    level: 'Beginner',
    price: 45,
    rating: 4.6,
    reviews: 980,
    students: 7240,
    lessons: 34,
    duration: '7h 10m',
    gradient: 'linear-gradient(135deg, #d97706 0%, #f59e0b 55%, #fbbf24 100%)',
    icon: 'megaphone',
    tags: ['SEO', 'Content', 'Social Media'],
    instructor: instructors[3],
    updatedAt: '2024-12-20',
  }),
  makeCourse({
    id: 'c6',
    title: 'Photography Masterclass: From Beginner to Pro',
    subtitle: 'Take stunning photos with any camera and develop your unique style.',
    category: 'Photography',
    level: 'Beginner',
    price: 65,
    rating: 4.8,
    reviews: 1120,
    students: 6890,
    lessons: 52,
    duration: '14h 05m',
    gradient: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 55%, #2dd4bf 100%)',
    icon: 'camera',
    tags: ['Photography', 'Editing', 'Composition'],
    instructor: instructors[4],
    updatedAt: '2025-01-08',
  }),
  makeCourse({
    id: 'c7',
    title: 'Advanced TypeScript Patterns',
    subtitle: 'Level up your type game with generics, utility types and advanced patterns.',
    category: 'Development',
    level: 'Advanced',
    price: 79,
    rating: 4.9,
    reviews: 760,
    students: 5120,
    lessons: 40,
    duration: '10h 30m',
    gradient: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%)',
    icon: 'braces',
    tags: ['TypeScript', 'Advanced', 'Frontend'],
    instructor: instructors[1],
    updatedAt: '2025-02-14',
  }),
  makeCourse({
    id: 'c8',
    title: 'Brand Identity & Visual Systems',
    subtitle: 'Create memorable brands with strategy, typography and design systems.',
    category: 'Design',
    level: 'Advanced',
    price: 75,
    rating: 4.7,
    reviews: 640,
    students: 4380,
    lessons: 44,
    duration: '11h 45m',
    gradient: 'linear-gradient(135deg, #be123c 0%, #e11d48 55%, #fb7185 100%)',
    icon: 'sparkles',
    tags: ['Branding', 'Typography', 'Design Systems'],
    instructor: instructors[4],
    updatedAt: '2025-01-22',
  }),
  makeCourse({
    id: 'c9',
    title: 'Machine Learning A–Z',
    subtitle: 'Build, train and deploy machine learning models with scikit-learn.',
    category: 'Data Science',
    level: 'Advanced',
    price: 99,
    oldPrice: 159,
    rating: 4.8,
    reviews: 1560,
    students: 10240,
    lessons: 72,
    duration: '22h 10m',
    gradient: 'linear-gradient(135deg, #4338ca 0%, #6366f1 55%, #818cf8 100%)',
    icon: 'brain',
    tags: ['ML', 'Python', 'scikit-learn'],
    instructor: instructors[2],
    updatedAt: '2025-02-05',
  }),
  makeCourse({
    id: 'c10',
    title: 'Product Management Essentials',
    subtitle: 'Learn to define, ship and grow products that customers love.',
    category: 'Business',
    level: 'Beginner',
    price: 55,
    rating: 4.7,
    reviews: 890,
    students: 6780,
    lessons: 36,
    duration: '8h 50m',
    gradient: 'linear-gradient(135deg, #0369a1 0%, #0284c7 55%, #38bdf8 100%)',
    icon: 'briefcase',
    tags: ['Product', 'Strategy', 'Agile'],
    instructor: instructors[3],
    updatedAt: '2025-01-30',
  }),
  makeCourse({
    id: 'c11',
    title: 'Docker & Kubernetes in Practice',
    subtitle: 'Containerise applications and orchestrate them with confidence.',
    category: 'Cloud & DevOps',
    level: 'Intermediate',
    price: 85,
    rating: 4.8,
    reviews: 720,
    students: 5940,
    lessons: 46,
    duration: '13h 20m',
    gradient: 'linear-gradient(135deg, #0e7490 0%, #06b6d4 55%, #22d3ee 100%)',
    icon: 'box',
    tags: ['Docker', 'Kubernetes', 'DevOps'],
    instructor: instructors[5],
    updatedAt: '2025-02-08',
  }),
  makeCourse({
    id: 'c12',
    title: 'Creative Writing Workshop',
    subtitle: 'Find your voice and craft stories that stay with readers.',
    category: 'Business',
    level: 'Beginner',
    price: 39,
    rating: 4.6,
    reviews: 430,
    students: 3120,
    lessons: 28,
    duration: '6h 15m',
    gradient: 'linear-gradient(135deg, #7e22ce 0%, #a855f7 55%, #c084fc 100%)',
    icon: 'pen',
    tags: ['Writing', 'Creativity', 'Storytelling'],
    instructor: instructors[0],
    updatedAt: '2024-12-12',
  }),
];

/* -------------------------------------------------------------------------- */
/*  Student learning data                                                       */
/* -------------------------------------------------------------------------- */

export const enrollments: Enrollment[] = [
  { id: 'e1', courseId: 'c1', progress: 68, completedLessons: 44, totalLessons: 64, enrolledAt: '2025-01-05', lastAccessed: '2 hours ago' },
  { id: 'e2', courseId: 'c3', progress: 32, completedLessons: 18, totalLessons: 56, enrolledAt: '2025-01-22', lastAccessed: 'Yesterday' },
  { id: 'e3', courseId: 'c7', progress: 91, completedLessons: 36, totalLessons: 40, enrolledAt: '2024-11-14', lastAccessed: '3 days ago', certificateEarned: true },
  { id: 'e4', courseId: 'c11', progress: 12, completedLessons: 6, totalLessons: 46, enrolledAt: '2025-02-01', lastAccessed: '5 days ago' },
];

export const assignments: Assignment[] = [
  { id: 'a1', title: 'Build a responsive portfolio', courseId: 'c1', dueDate: '2025-03-14', status: 'pending', points: 100, description: 'Create a responsive personal portfolio using React and Tailwind CSS.' },
  { id: 'a2', title: 'Data exploration notebook', courseId: 'c3', dueDate: '2025-03-20', status: 'submitted', points: 100, description: 'Explore a dataset and document your findings in a Jupyter notebook.' },
  { id: 'a3', title: 'Type-safe API client', courseId: 'c7', dueDate: '2025-02-28', status: 'graded', points: 100, grade: 94, description: 'Build a fully type-safe API client with generics and utility types.' },
  { id: 'a4', title: 'Containerise a microservice', courseId: 'c11', dueDate: '2025-02-18', status: 'overdue', points: 100, description: 'Write a Dockerfile and deployment manifest for a sample service.' },
  { id: 'a5', title: 'Design system audit', courseId: 'c2', dueDate: '2025-04-02', status: 'pending', points: 100, description: 'Audit an existing interface and propose design system improvements.' },
];

export const quizzes: Quiz[] = [
  { id: 'q1', title: 'React Fundamentals', courseId: 'c1', questions: 20, duration: '15 min', attempts: 2, bestScore: 88, status: 'completed' },
  { id: 'q2', title: 'Python Data Wrangling', courseId: 'c3', questions: 15, duration: '20 min', attempts: 0, status: 'not_started' },
  { id: 'q3', title: 'Advanced Types', courseId: 'c7', questions: 25, duration: '30 min', attempts: 1, bestScore: 92, status: 'completed' },
  { id: 'q4', title: 'Docker Basics', courseId: 'c11', questions: 12, duration: '10 min', attempts: 0, status: 'not_started' },
];

export const certificates: Certificate[] = [
  { id: 'cert1', courseId: 'c7', issuedAt: '2025-02-12', credentialId: 'CF-2025-8F3A2B', grade: 'Distinction' },
  { id: 'cert2', courseId: 'c4', issuedAt: '2024-12-08', credentialId: 'CF-2024-1C9D4E', grade: 'Pass with merit' },
];

/* -------------------------------------------------------------------------- */
/*  Admin / instructor management data                                          */
/* -------------------------------------------------------------------------- */

export const allUsers: User[] = [
  ...demoUsers,
  { id: 'u4', name: 'Priya Sharma', email: 'priya@example.com', role: 'student', avatarColor: '#ec4899', joinedAt: '2025-01-18', status: 'active' },
  { id: 'u5', name: 'Marcus Lee', email: 'marcus@example.com', role: 'student', avatarColor: '#14b8a6', joinedAt: '2025-01-20', status: 'active' },
  { id: 'u6', name: 'Emily Carter', email: 'emily@example.com', role: 'student', avatarColor: '#f59e0b', joinedAt: '2025-02-01', status: 'suspended' },
  { id: 'u7', name: 'Daniel Kim', email: 'daniel@example.com', role: 'instructor', avatarColor: '#3b82f6', joinedAt: '2024-08-11', status: 'active' },
  { id: 'u8', name: 'Olivia Brown', email: 'olivia@example.com', role: 'student', avatarColor: '#8b5cf6', joinedAt: '2025-02-10', status: 'active' },
  { id: 'u9', name: 'Ahmed Hassan', email: 'ahmed@example.com', role: 'student', avatarColor: '#0ea5e9', joinedAt: '2025-02-14', status: 'active' },
  { id: 'u10', name: 'Sofia Rossi', email: 'sofia@example.com', role: 'student', avatarColor: '#ef4444', joinedAt: '2025-02-18', status: 'active' },
];

export const activityLogs: ActivityLog[] = [
  { id: 'log1', user: 'Jordan Blake', avatarColor: '#0f172a', action: 'published course', target: 'Advanced TypeScript Patterns', category: 'course', ip: '192.168.1.10', timestamp: '2025-02-18T09:24:00Z' },
  { id: 'log2', user: 'Priya Sharma', avatarColor: '#ec4899', action: 'logged in from', target: 'Chrome on macOS', category: 'auth', ip: '10.0.0.42', timestamp: '2025-02-18T08:12:00Z' },
  { id: 'log3', user: 'Marcus Lee', avatarColor: '#14b8a6', action: 'enrolled in', target: 'Data Science with Python', category: 'course', ip: '172.16.4.8', timestamp: '2025-02-17T21:45:00Z' },
  { id: 'log4', user: 'System', avatarColor: '#64748b', action: 'completed backup of', target: 'production database', category: 'system', ip: 'localhost', timestamp: '2025-02-17T03:00:00Z' },
  { id: 'log5', user: 'Emily Carter', avatarColor: '#f59e0b', action: 'account was', target: 'suspended by admin', category: 'user', ip: '192.168.1.55', timestamp: '2025-02-16T16:30:00Z' },
  { id: 'log6', user: 'Sofia Rossi', avatarColor: '#ef4444', action: 'made a payment of', target: '$99.00 for ML A–Z', category: 'payment', ip: '10.0.0.91', timestamp: '2025-02-16T12:05:00Z' },
  { id: 'log7', user: 'Daniel Kim', avatarColor: '#3b82f6', action: 'submitted course for review', target: 'Kubernetes Deep Dive', category: 'course', ip: '172.16.4.20', timestamp: '2025-02-15T14:22:00Z' },
  { id: 'log8', user: 'Ahmed Hassan', avatarColor: '#0ea5e9', action: 'earned a certificate for', target: 'AWS Cloud Practitioner', category: 'course', ip: '192.168.1.77', timestamp: '2025-02-15T10:11:00Z' },
];

/* -------------------------------------------------------------------------- */
/*  Analytics series                                                            */
/* -------------------------------------------------------------------------- */

export const revenueSeries: AnalyticsPoint[] = [
  { label: 'Jan', value: 12400 }, { label: 'Feb', value: 15200 }, { label: 'Mar', value: 14100 },
  { label: 'Apr', value: 18900 }, { label: 'May', value: 21300 }, { label: 'Jun', value: 19800 },
  { label: 'Jul', value: 25600 }, { label: 'Aug', value: 28900 }, { label: 'Sep', value: 27400 },
  { label: 'Oct', value: 31200 }, { label: 'Nov', value: 34800 }, { label: 'Dec', value: 39600 },
];

export const enrollmentSeries: AnalyticsPoint[] = [
  { label: 'Jan', value: 320 }, { label: 'Feb', value: 410 }, { label: 'Mar', value: 380 },
  { label: 'Apr', value: 520 }, { label: 'May', value: 610 }, { label: 'Jun', value: 580 },
  { label: 'Jul', value: 720 }, { label: 'Aug', value: 810 }, { label: 'Sep', value: 760 },
  { label: 'Oct', value: 920 }, { label: 'Nov', value: 1040 }, { label: 'Dec', value: 1180 },
];

export const weeklyActivity: AnalyticsPoint[] = [
  { label: 'Mon', value: 62 }, { label: 'Tue', value: 78 }, { label: 'Wed', value: 55 },
  { label: 'Thu', value: 90 }, { label: 'Fri', value: 72 }, { label: 'Sat', value: 45 }, { label: 'Sun', value: 38 },
];

export const categoryBreakdown = [
  { name: 'Development', value: 38, color: '#4f46e5' },
  { name: 'Design', value: 24, color: '#ec4899' },
  { name: 'Data Science', value: 18, color: '#8b5cf6' },
  { name: 'Business', value: 12, color: '#f59e0b' },
  { name: 'Other', value: 8, color: '#94a3b8' },
];
