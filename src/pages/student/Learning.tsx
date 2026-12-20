import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Settings, Maximize,
  CheckCircle2, Circle, FileText, Download, ChevronLeft, ChevronRight,
  Clock, MessageSquare, StickyNote, ListVideo, Award, Lock, Check,
} from 'lucide-react';
import { useCourse } from '@/lib/hooks';
import { useNotifications } from '@/context/NotificationContext';
import { getCourseIcon } from '@/lib/icons';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Tabs } from '@/components/ui/Tabs';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/common/ErrorState';
import type { Lesson } from '@/types';

const TOTAL_SECONDS = 600;
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const resources = [
  { name: 'Course slides.pdf', size: '4.2 MB' },
  { name: 'Starter files.zip', size: '12.8 MB' },
  { name: 'Cheat sheet.pdf', size: '1.1 MB' },
];

export default function Learning() {
  const { courseId = '' } = useParams();
  const { data: course, isPending, isError, refetch } = useCourse(courseId);
  const { success } = useNotifications();
  const [activeId, setActiveId] = useState('l1');
  const [completed, setCompleted] = useState<string[]>(['l1', 'l2']);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(74);
  const [muted, setMuted] = useState(false);
  const [tab, setTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setTime((t) => (t >= TOTAL_SECONDS ? 0 : t + 1)), 1000);
    return () => window.clearInterval(timer);
  }, [playing]);

  const lessons = useMemo(() => course?.curriculum?.flatMap((s) => s.lessons) ?? [], [course]);
  const active: Lesson | undefined = lessons.find((l) => l.id === activeId) ?? lessons[0];
  const index = lessons.findIndex((l) => l.id === activeId);
  const progress = Math.round((completed.length / Math.max(1, lessons.length)) * 100);

  const selectLesson = (l: Lesson) => {
    setActiveId(l.id);
    setTime(0);
    setPlaying(false);
  };
  const markComplete = () => {
    if (active && !completed.includes(active.id)) {
      setCompleted((c) => [...c, active.id]);
      success('Lesson completed', 'Your progress has been updated.');
    }
  };
  const next = () => { if (index < lessons.length - 1) selectLesson(lessons[index + 1]); };
  const prev = () => { if (index > 0) selectLesson(lessons[index - 1]); };

  if (isPending) return <div className="space-y-4"><Skeleton className="aspect-video w-full rounded-2xl" /><Skeleton className="h-8 w-1/2" /><Skeleton className="h-40 w-full" /></div>;
  if (isError || !course) return <ErrorState message="We couldn't load this lesson." onRetry={refetch} />;

  const Icon = getCourseIcon(course.icon);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <Link to={`/course/${course.id}`} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 dark:text-slate-400"><ArrowLeft className="h-4 w-4" /> Back to course</Link>
          <h1 className="mt-2 truncate text-xl font-semibold tracking-tight text-slate-900 dark:text-white">{course.title}</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => setSidebarOpen((s) => !s)} leftIcon={<ListVideo className="h-4 w-4" />}>{sidebarOpen ? 'Hide' : 'Show'} lessons</Button>
          <div className="hidden min-w-40 sm:block"><div className="mb-1 flex justify-between text-xs"><span className="text-slate-500 dark:text-slate-400">Course progress</span><span className="font-semibold text-brand-600 dark:text-brand-400">{progress}%</span></div><ProgressBar value={progress} size="sm" /></div>
        </div>
      </div>

      <div className={cn('grid gap-5', sidebarOpen ? 'xl:grid-cols-[1fr_340px]' : 'grid-cols-1')}>
        <div className="min-w-0 space-y-5">
          {/* Video player */}
          <div className="group relative aspect-video overflow-hidden rounded-2xl bg-slate-950 shadow-card-hover">
            <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ background: `radial-gradient(ellipse at 50% 40%, ${course.gradient.split(',')[1]?.replace(')', '') || '#4f46e5'}, #0f172a 70%)` }}>
              <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '26px 26px' }} />
              <Icon className="h-28 w-28 text-white/10" strokeWidth={0.7} />
              <div className="relative z-10 text-center">
                <p className="text-xs font-medium uppercase tracking-widest text-white/50">Now playing</p>
                <h2 className="mt-2 max-w-lg text-lg font-semibold text-white sm:text-2xl">{active?.title}</h2>
                <p className="mt-1 text-sm text-white/40">{course.instructor.name}</p>
              </div>
              {!playing && (
                <button onClick={() => setPlaying(true)} className="absolute z-20 flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-900 shadow-xl transition-transform hover:scale-110" aria-label="Play">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </button>
              )}
            </div>

            {/* Controls */}
            <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent px-4 pb-3 pt-10">
              <div className="mb-2 h-1 w-full cursor-pointer rounded-full bg-white/20" onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setTime(Math.round(((e.clientX - rect.left) / rect.width) * TOTAL_SECONDS));
              }}>
                <div className="relative h-full rounded-full bg-brand-500" style={{ width: `${(time / TOTAL_SECONDS) * 100}%` }}>
                  <span className="absolute -right-1.5 -top-1 h-3 w-3 rounded-full bg-white opacity-0 transition group-hover:opacity-100" />
                </div>
              </div>
              <div className="flex items-center gap-3 text-white">
                <button onClick={() => setPlaying((p) => !p)} className="hover:text-brand-300">{playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}</button>
                <button onClick={() => setTime((t) => Math.max(0, t - 10))} className="text-white/70 hover:text-white"><SkipBack className="h-4 w-4" /></button>
                <button onClick={() => setTime((t) => Math.min(TOTAL_SECONDS, t + 10))} className="text-white/70 hover:text-white"><SkipForward className="h-4 w-4" /></button>
                <button onClick={() => setMuted((m) => !m)} className="text-white/70 hover:text-white">{muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}</button>
                <span className="text-xs tabular-nums text-white/70">{fmt(time)} / {fmt(TOTAL_SECONDS)}</span>
                <div className="ml-auto flex items-center gap-3">
                  <button className="flex items-center gap-1 text-xs text-white/70 hover:text-white"><Settings className="h-4 w-4" /> 1x</button>
                  <button className="text-white/70 hover:text-white"><Maximize className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          </div>

          {/* Under player */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs text-slate-400">Lesson {index + 1} of {lessons.length}</p>
              <h2 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">{active?.title}</h2>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled={index <= 0} onClick={prev} leftIcon={<ChevronLeft className="h-4 w-4" />}>Previous</Button>
              <Button variant="outline" size="sm" disabled={!completed.includes(activeId)} onClick={next} rightIcon={<ChevronRight className="h-4 w-4" />}>Next</Button>
              <Button size="sm" variant={completed.includes(activeId) ? 'soft' : 'primary'} onClick={markComplete} leftIcon={completed.includes(activeId) ? <Check className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}>
                {completed.includes(activeId) ? 'Completed' : 'Mark complete'}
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
                <div className="prose-sm max-w-none text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <p>In this lesson, we'll explore <strong className="text-slate-900 dark:text-white">{active?.title.toLowerCase()}</strong> step by step. Follow along with the video and use the downloadable resources to practice on your own.</p>
                  <p className="mt-3">Key takeaways: understanding the core concepts, applying them in a practical example, and knowing when to use each technique in your own projects.</p>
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
                    { name: 'Priya Sharma', color: '#ec4899', text: 'This explanation finally made it click for me. Thank you!' },
                    { name: 'Marcus Lee', color: '#14b8a6', text: 'Is there a recommended way to handle edge cases here?' },
                  ].map((c) => (
                    <div key={c.name} className="flex gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white" style={{ background: c.color }}>{c.name.split(' ').map((n) => n[0]).join('')}</span>
                      <div><p className="text-sm font-medium text-slate-900 dark:text-white">{c.name}</p><p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{c.text}</p></div>
                    </div>
                  ))}
                  <input placeholder="Add a comment…" className="h-10 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-brand-400 dark:border-slate-700 dark:bg-slate-950" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Lesson navigation */}
        {sidebarOpen && (
          <aside className="rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 p-4 dark:border-slate-800">
              <div><h3 className="font-semibold text-slate-900 dark:text-white">Course content</h3><p className="mt-0.5 text-xs text-slate-400">{completed.length} of {lessons.length} completed</p></div>
              <Badge variant="brand">{progress}%</Badge>
            </div>
            <div className="max-h-[620px] overflow-y-auto scrollbar-thin">
              {course.curriculum?.map((section, si) => (
                <div key={section.id} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
                  <div className="flex items-center justify-between bg-slate-50/70 px-4 py-3 dark:bg-slate-800/30">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Section {si + 1}: {section.title}</p>
                    <span className="text-[11px] text-slate-400">{section.lessons.length} lessons</span>
                  </div>
                  {section.lessons.map((l) => {
                    const isActive = l.id === activeId;
                    const isDone = completed.includes(l.id);
                    return (
                      <button key={l.id} onClick={() => selectLesson(l)} className={cn('flex w-full items-start gap-3 px-4 py-3 text-left transition', isActive ? 'bg-brand-50 dark:bg-brand-950/40' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50')}>
                        <span className="mt-0.5">{isDone ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600" />}</span>
                        <span className="min-w-0 flex-1">
                          <span className={cn('block text-sm font-medium leading-snug', isActive ? 'text-brand-700 dark:text-brand-300' : 'text-slate-700 dark:text-slate-300')}>{l.title}</span>
                          <span className="mt-1 flex items-center gap-2 text-[11px] text-slate-400"><Clock className="h-3 w-3" /> {l.duration} {l.type === 'quiz' && <span className="rounded bg-amber-100 px-1 dark:bg-amber-950/50">Quiz</span>}</span>
                        </span>
                        {!l.preview && <Lock className="mt-0.5 h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />}
                      </button>
                    );
                  })}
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
