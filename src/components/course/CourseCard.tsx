import { Link } from 'react-router-dom';
import { Clock, PlayCircle, Users, Award } from 'lucide-react';
import type { Course } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Rating } from '@/components/ui/Rating';
import { getCourseIcon } from '@/lib/icons';
import { cn, formatCurrency, formatNumber } from '@/lib/utils';

export function CourseThumb({ course, className, showPlay = true }: { course: Course; className?: string; showPlay?: boolean }) {
  const Icon = getCourseIcon(course.icon);
  return (
    <div
      className={cn('relative flex h-40 w-full items-center justify-center overflow-hidden rounded-xl', className)}
      style={{ background: course.gradient }}
    >
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, white 1px, transparent 1px)', backgroundSize: '18px 18px' }} />
      <Icon className="relative h-14 w-14 text-white/90" strokeWidth={1.4} />
      <div className="absolute left-3 top-3 flex gap-2">
        {course.bestseller && <Badge className="border-0 bg-white/95 text-amber-700 dark:bg-slate-900/90 dark:text-amber-300"><Award className="h-3 w-3" /> Bestseller</Badge>}
      </div>
      {showPlay && (
        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-transform group-hover:scale-110">
          <PlayCircle className="h-5 w-5" />
        </span>
      )}
    </div>
  );
}

export function CourseCard({ course, variant = 'grid' }: { course: Course; variant?: 'grid' | 'list' }) {
  if (variant === 'list') {
    return (
      <Link to={`/course/${course.id}`} className="group flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card transition-all hover:shadow-card-hover sm:flex-row dark:border-slate-800 dark:bg-slate-900">
        <CourseThumb course={course} className="h-32 w-full shrink-0 sm:h-28 sm:w-44" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Badge variant="brand">{course.category}</Badge>
            <span className="text-xs text-slate-400">{course.level}</span>
          </div>
          <h3 className="mt-2 font-semibold text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">{course.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{course.subtitle}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1"><Avatar name={course.instructor.name} color={course.instructor.avatarColor} size="xs" /> {course.instructor.name}</span>
            <span className="flex items-center gap-1"><Rating value={course.rating} /></span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {course.duration}</span>
            <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {formatNumber(course.students)}</span>
          </div>
        </div>
        <div className="flex shrink-0 items-end sm:flex-col sm:items-end sm:justify-between">
          <span className="text-lg font-bold text-slate-900 dark:text-white">{formatCurrency(course.price)}</span>
          {course.oldPrice && <span className="text-sm text-slate-400 line-through">{formatCurrency(course.oldPrice)}</span>}
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/course/${course.id}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900">
      <div className="p-3 pb-0">
        <CourseThumb course={course} />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between">
          <Badge variant="brand">{course.category}</Badge>
          <Rating value={course.rating} count={course.reviews} />
        </div>
        <h3 className="mt-3 line-clamp-2 font-semibold leading-snug text-slate-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">{course.title}</h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">{course.subtitle}</p>
        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Avatar name={course.instructor.name} color={course.instructor.avatarColor} size="xs" />
          <span>{course.instructor.name}</span>
        </div>
        <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {course.duration}</span>
          <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {formatNumber(course.students)}</span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-slate-900 dark:text-white">{formatCurrency(course.price)}</span>
            {course.oldPrice && <span className="text-sm text-slate-400 line-through">{formatCurrency(course.oldPrice)}</span>}
          </div>
          <span className="text-xs font-medium text-brand-600 dark:text-brand-400">View course →</span>
        </div>
      </div>
    </Link>
  );
}
