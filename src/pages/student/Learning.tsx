import { useState, useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ArrowLeft, CheckCircle2, Circle, FileText, Download, ChevronLeft, ChevronRight,
  Clock, MessageSquare, StickyNote, ListVideo, Award, Lock, Check,
} from '@/components/icons';
import { useCourse, useLessons, useEnrollments, queryKeys } from '@/lib/hooks';
import { endpoints, type ApiLesson } from '@/lib/endpoints';
import { useNotifications } from '@/context/NotificationContext';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Tabs } from '@/components/ui/Tabs';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/common/ErrorState';

export default function Learning() {
  const { courseId = '' } = useParams();
  const courseQ = useCourse(courseId);
  const lessonsQ = useLessons(courseId);
  const enrollmentsQ = useEnrollments();
  const { success, error } = useNotifications();
  const queryClient = useQueryClient();
  const videoRef = useRef<HTMLVideoElement>(null);

  const [activeId, setActiveId] = useState<string>('');
  const [tab, setTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const lessons = lessonsQ.data ?? [];
  const active: ApiLesson | undefined = lessons.find((l) => l.id === activeId) ?? lessons[0];
  const index = lessons.findIndex((l) => l.id === active?.id);
  const completedCount = lessons.filter((l) => l.completed).length;
  const enrollment = enrollmentsQ.data?.find((e) => e.courseId === courseId);
  const progress = enrollment?.progress ?? Math.round((completedCount / Math.max(1, lessons.length)) * 100);

  useEffect(() => {
    if (lessons.length && !lessons.some((l) => l.id === activeId)) setActiveId(lessons[0].id);
  }, [lessons, activeId]);

  const completeMutation = useMutation({
    mutationFn: (lessonId: string) => endpoints.completeLesson(lessonId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.lessons(courseId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.enrollments });
      success('Progress updated', 'Your lesson completion has been saved.');
    },
    onError: () => error('Could not update progress', 'Please try again.'),
  });

  const selectLesson = (lesson: ApiLesson) => {
    setActiveId(lesson.id);
    videoRef.current?.pause();
  };
  const next = () => { if (index < lessons.length - 1) selectLesson(lessons[index + 1]); };
  const prev = () => { if (index > 0) selectLesson(lessons[index - 1]); };

  if (courseQ.isPending || lessonsQ.isPending) {
    return <div className="space-y-4"><Skeleton className="aspect-video w-full rounded-2xl" /><Skeleton className="h-8 w-1/2" /><Skeleton className="h-40 w-full" /></div>;
  }
  if (courseQ.isError || lessonsQ.isError || !courseQ.data) {
    return <ErrorState message="We couldn't load this lesson." onRetry={() => { courseQ.refetch(); lessonsQ.refetch(); }} />;
  }

  const course = courseQ.data;
  const resources = active?.resources ?? [
    { name: 'Course slides.pdf', size: '4.2 MB' },
    { name: 'Starter files.zip', size: '12.8 MB' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <Link to={`/course/${course.id}`} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 dark:text-slate-400"><ArrowLeft className="h-4 w-4" /> Back to course</Link>
          <h1 className="display-title mt-1 truncate text-2xl text-slate-900 dark:text-slate-50">{course.title}</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => setSidebarOpen((s) => !s)} leftIcon={<ListVideo className="h-4 w-4" />}>{sidebarOpen ? 'Hide' : 'Show'} lessons</Button>
          <div className="hidden min-w-40 sm:block">
            <div className="mb-1 flex justify-between text-xs"><span className="text-slate-500 dark:text-slate-400">Course progress</span><span className="font-semibold text-brand-600 dark:text-brand-400">{progress}%</span></div>
            <ProgressBar value={progress} size="sm" />
          </div>
        </div>
      </div>

      <div className={cn('grid gap-5', sidebarOpen ? 'xl:grid-cols-[1fr_340px]' : 'grid-cols-1')}>
        <div className="min-w-0 space-y-5">
          {/* Real video player */}
          <div className="overflow-hidden rounded-2xl bg-slate-950 shadow-card-hover">
            {active?.videoUrl ? (
              <video
                key={active.id}
                ref={videoRef}
                src={active.videoUrl}
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full bg-black"
              />
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center text-center text-white" style={{ background: course.gradient }}>
                <FileText className="h-12 w-12 text-white/60" />
                <p className="mt-3 text-lg font-medium">{active?.title ?? 'No lesson selected'}</p>
                <p className="mt-1 text-sm text-white/60">This lesson is a written article.</p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-slate-400">Lesson {index + 1} of {lessons.length}</p>
              <h2 className="display-title mt-1 text-2xl text-slate-900 dark:text-slate-50">{active?.title}</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" disabled={index <= 0} onClick={prev} leftIcon={<ChevronLeft className="h-4 w-4" />}>Previous</Button>
              <Button variant="outline" size="sm" disabled={index >= lessons.length - 1} onClick={next} rightIcon={<ChevronRight className="h-4 w-4" />}>Next</Button>
              <Button
                size="sm"
                variant={active?.completed ? 'soft' : 'primary'}
                disabled={!active || active.completed || completeMutation.isPending}
                onClick={() => active && completeMutation.mutate(active.id)}
                leftIcon={active?.completed ? <Check className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
              >
                {active?.completed ? 'Completed' : 'Mark complete'}
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
            <Tabs items={[
              { id: 'overview', label: 'Overview', icon: <FileText className="h-4 w-4" /> },
              { id: 'resources', label: 'Resources', icon: <Download className="h-4 w-4" />, count: resources.length },
              { id: 'notes', label: 'Notes', icon: <StickyNote className="h-4 w-4" /> },
              { id: 'discussion', label: 'Discussion', icon: <MessageSquare className="h-4 w-4" />, count: 12 },
            ]} active={tab} onChange={setTab} className="px-4" />
            <div className="p-6">
              {tab === 'overview' && (
                <div className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <p>{active?.description || `In this lesson you will explore ${active?.title?.toLowerCase() ?? 'this topic'} with practical examples.`}</p>
                  <p className="flex items-center gap-1.5 text-xs text-slate-400"><Clock className="h-3.5 w-3.5" /> {active?.duration} · {active?.type}</p>
                </div>
              )}
              {tab === 'resources' && (
                <div className="space-y-2">
                  {resources.map((r) => (
                    <div key={r.name} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400"><FileText className="h-4 w-4" /></div>
                      <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-slate-800 dark:text-white">{r.name}</p><p className="text-xs text-slate-400">{r.size}</p></div>
                      <Button variant="ghost" size="sm" leftIcon={<Download className="h-4 w-4" />} onClick={() => success('Download started', `${r.name} is being downloaded.`)}>Download</Button>
                    </div>
                  ))}
                </div>
              )}
              {tab === 'notes' && (
                <div>
                  <textarea placeholder="Jot down your notes for this lesson…" className="min-h-32 w-full rounded-lg border border-slate-200 bg-white p-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-950" />
                  <Button size="sm" className="mt-3" onClick={() => success('Note saved', 'Your note has been saved for this lesson.')}>Save note</Button>
                </div>
              )}
              {tab === 'discussion' && (
                <div className="space-y-4">
                  {[
                    { name: 'Priya Sharma', text: 'This explanation finally made it click for me. Thank you!' },
                    { name: 'Marcus Lee', text: 'Is there a recommended way to handle edge cases here?' },
                  ].map((c) => (
                    <div key={c.name} className="flex gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">{c.name.split(' ').map((n) => n[0]).join('')}</span>
                      <div><p className="text-sm font-medium text-slate-900 dark:text-white">{c.name}</p><p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{c.text}</p></div>
                    </div>
                  ))}
                  <input placeholder="Add a comment…" className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-brand-400 dark:border-slate-700 dark:bg-slate-950" />
                </div>
              )}
            </div>
          </div>
        </div>

        {sidebarOpen && (
          <aside className="rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 p-4 dark:border-slate-800">
              <div><h3 className="font-semibold text-slate-900 dark:text-white">Course content</h3><p className="mt-0.5 text-xs text-slate-400">{completedCount} of {lessons.length} completed</p></div>
              <Badge variant="brand">{progress}%</Badge>
            </div>
            <div className="max-h-[620px] overflow-y-auto scrollbar-thin">
              {[...new Set(lessons.map((l) => l.section ?? 'Course content'))].map((section) => (
                <div key={section} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
                  <div className="flex items-center justify-between bg-slate-50/70 px-4 py-3 dark:bg-slate-800/30">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{section}</p>
                    <span className="text-[11px] text-slate-400">{lessons.filter((l) => (l.section ?? 'Course content') === section).length} lessons</span>
                  </div>
                  {lessons.filter((l) => (l.section ?? 'Course content') === section).map((lesson) => (
                    <button key={lesson.id} onClick={() => selectLesson(lesson)} className={cn('flex w-full items-start gap-3 px-4 py-3 text-left transition', lesson.id === active?.id ? 'bg-brand-50 dark:bg-brand-950/40' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50')}>
                      <span className="mt-0.5">{lesson.completed ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600" />}</span>
                      <span className="min-w-0 flex-1">
                        <span className={cn('block text-sm font-medium leading-snug', lesson.id === active?.id ? 'text-brand-700 dark:text-brand-300' : 'text-slate-700 dark:text-slate-300')}>{lesson.title}</span>
                        <span className="mt-1 flex items-center gap-2 text-[11px] text-slate-400"><Clock className="h-3 w-3" /> {lesson.duration} {lesson.type === 'quiz' && <span className="rounded bg-amber-100 px-1 dark:bg-amber-950/50">Quiz</span>}</span>
                      </span>
                      {!lesson.preview && <Lock className="mt-0.5 h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />}
                    </button>
                  ))}
                </div>
              ))}
            </div>
            <div className="border-t border-slate-100 p-4 dark:border-slate-800">
              <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-xs text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300">
                <Award className="h-4 w-4 shrink-0" /> Complete all lessons to earn your certificate
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
