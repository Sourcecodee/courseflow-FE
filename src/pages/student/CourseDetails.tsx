import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Users, BarChart3, Globe2, PlayCircle, Check, ChevronDown, Award, Infinity, Smartphone, BookOpen, FileText, Share2, Heart, Lock } from '@/components/icons';
import { useCourse, useCourses, useEnrollments, queryKeys } from '@/lib/hooks';
import { endpoints } from '@/lib/endpoints';
import { useNotifications } from '@/context/NotificationContext';
import { getCourseIcon } from '@/lib/icons';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { CourseThumb } from '@/components/course/CourseCard';
import { CourseCard } from '@/components/course/CourseCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Rating } from '@/components/ui/Rating';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Tabs } from '@/components/ui/Tabs';
import { Card, CardContent } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/common/ErrorState';

const mockReviews = [
  { name: 'Priya Sharma', color: '#D98A1E', date: 'Feb 12, 2025', rating: 5, text: 'Absolutely fantastic course. The explanations are clear and the projects are genuinely useful. Highly recommended!' },
  { name: 'Marcus Lee', color: '#7FAF72', date: 'Feb 08, 2025', rating: 5, text: 'Well structured and easy to follow. I went from zero to building my own app in a couple of weeks.' },
  { name: 'Emily Carter', color: '#E88A6C', date: 'Jan 30, 2025', rating: 4, text: 'Great content and a very knowledgeable instructor. Would love more advanced examples in the later sections.' },
];

export default function CourseDetails() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { data: course, isPending, isError, refetch } = useCourse(id);
  const { data: courses = [] } = useCourses();
  const { success, error } = useNotifications();
  const enrollmentsQ = useEnrollments();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState('overview');
  const [openSection, setOpenSection] = useState<string | null>(null);


  const enrolled = enrollmentsQ.data?.some((e) => e.courseId === course?.id) ?? false;
  const enrollMutation = useMutation({
    mutationFn: () => endpoints.enroll(course?.id ?? ''),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.enrollments });
      success('Enrolled successfully!', `You now have access to ${course?.title}.`);
    },
    onError: () => error('Could not enroll', 'Please try again.'),
  });
  const enroll = () => enrollMutation.mutate();
  const currentOpen = openSection || course?.curriculum?.[0]?.id || null;

  if (isPending) return <div className="space-y-6"><Skeleton className="h-64 w-full rounded-2xl" /><div className="grid gap-6 lg:grid-cols-3"><div className="space-y-4 lg:col-span-2"><Skeleton className="h-8 w-2/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /><Skeleton className="h-40 w-full" /></div><Skeleton className="h-80 rounded-2xl" /></div></div>;
  if (isError || !course) return <ErrorState message="We couldn't find that course." onRetry={refetch} />;

  const Icon = getCourseIcon(course.icon);
  const related = courses.filter((c) => c.id !== course.id && c.category === course.category).slice(0, 3);
  const lessons = course.curriculum?.flatMap((s) => s.lessons) ?? [];


  return (
    <div className="space-y-6">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 dark:text-slate-400"><ArrowLeft className="h-4 w-4" /> Back</button>

      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl" style={{ background: course.gradient }}>
        <Icon className="absolute -right-10 -top-12 h-72 w-72 text-white/10" strokeWidth={0.8} />
        <div className="relative p-6 text-white sm:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-0 bg-white/20 text-white backdrop-blur-sm">{course.category}</Badge>
            <Badge className="border-0 bg-white/20 text-white backdrop-blur-sm">{course.level}</Badge>
            {course.bestseller && <Badge className="border-0 bg-amber-400 text-amber-950"><Award className="h-3 w-3" /> Bestseller</Badge>}
          </div>
          <h1 className="mt-4 max-w-2xl text-2xl font-semibold leading-tight tracking-tight sm:text-4xl">{course.title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">{course.subtitle}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <span className="flex items-center gap-2"><Avatar name={course.instructor.name} color={course.instructor.avatarColor} size="sm" ring /> <span className="font-medium">{course.instructor.name}</span></span>
            <span className="flex items-center gap-1.5"><Rating value={course.rating} count={course.reviews} /></span>
            <span className="flex items-center gap-1.5"><Users className="h-4 w-4" /> {formatNumber(course.students)} students</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> Updated {course.updatedAt}</span>
            <span className="flex items-center gap-1.5"><Globe2 className="h-4 w-4" /> English</span>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <Tabs
            items={[{ id: 'overview', label: 'Overview' }, { id: 'curriculum', label: 'Curriculum', count: lessons.length }, { id: 'instructor', label: 'Instructor' }, { id: 'reviews', label: 'Reviews' }]}
            active={tab}
            onChange={setTab}
          />

          <div className="pt-6">
            {tab === 'overview' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">What you'll learn</h2>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {(course.whatYouLearn ?? []).map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {item}</div>
                    ))}
                  </div>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">About this course</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{course.description}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">This course is designed for curious minds who want to build real, tangible skills. Each lesson combines clear explanations with hands-on practice, so you'll learn by doing — not just watching. By the end, you'll have the confidence and a portfolio of work to show for it.</p>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Requirements</h2>
                  <ul className="mt-3 space-y-2">{(course.requirements ?? []).map((r) => <li key={r} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />{r}</li>)}</ul>
                </div>
                <div className="flex flex-wrap gap-2">{(course.tags ?? []).map((t) => <Badge key={t} variant="neutral">{t}</Badge>)}</div>
              </div>
            )}

            {tab === 'curriculum' && (
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm text-slate-500 dark:text-slate-400">{course.curriculum?.length ?? 0} sections · {lessons.length} lessons · {course.duration}</p>
                  <button onClick={() => setOpenSection(currentOpen ? null : (course.curriculum?.[0]?.id ?? null))} className="text-sm font-medium text-brand-600 dark:text-brand-400">Toggle all</button>
                </div>
                <div className="space-y-3">
                  {course.curriculum?.map((section) => (
                    <div key={section.id} className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                      <button onClick={() => setOpenSection(openSection === section.id ? null : section.id)} className="flex w-full items-center justify-between bg-slate-50 px-5 py-4 text-left dark:bg-slate-800/50">
                        <div><p className="font-medium text-slate-900 dark:text-white">{section.title}</p><p className="mt-0.5 text-xs text-slate-400">{section.lessons.length} lessons</p></div>
                        <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform ${currentOpen === section.id ? 'rotate-180' : ''}`} />
                      </button>
                      {currentOpen === section.id && (
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                          {section.lessons.map((l) => (
                            <div key={l.id} className="flex items-center gap-3 px-5 py-3">
                              <span className="text-slate-400">{l.type === 'video' ? <PlayCircle className="h-4 w-4" /> : l.type === 'quiz' ? <BarChart3 className="h-4 w-4" /> : <FileText className="h-4 w-4" />}</span>
                              <span className="flex-1 text-sm text-slate-700 dark:text-slate-300">{l.title}</span>
                              {l.preview && <button onClick={enroll} className="text-xs font-medium text-brand-600 hover:underline dark:text-brand-400">Preview</button>}
                              {!l.preview && <Lock className="h-3.5 w-3.5 text-slate-300" />}
                              <span className="text-xs text-slate-400">{l.duration}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'instructor' && (
              <Card>
                <CardContent className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <Avatar name={course.instructor.name} color={course.instructor.avatarColor} size="xl" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{course.instructor.name}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{course.instructor.title}</p>
                    <div className="mt-3 flex flex-wrap gap-5 text-sm text-slate-600 dark:text-slate-300">
                      <span className="flex items-center gap-1.5"><Rating value={course.instructor.rating} /> instructor rating</span>
                      <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-slate-400" /> {formatNumber(course.instructor.students)} students</span>
                      <span className="flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-slate-400" /> {course.instructor.courses} courses</span>
                    </div>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">{course.instructor.name} brings years of real-world experience into every lesson, with a teaching style that makes complex ideas feel simple and approachable.</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {tab === 'reviews' && (
              <div className="space-y-5">
                <div className="flex items-center gap-6 rounded-xl border border-slate-200 p-5 dark:border-slate-800">
                  <div className="text-center"><p className="text-4xl font-bold text-slate-900 dark:text-white">{course.rating}</p><Rating value={course.rating} /><p className="mt-1 text-xs text-slate-400">Course rating</p></div>
                  <div className="flex-1 space-y-1.5">
                    {[5,4,3,2,1].map((s) => <div key={s} className="flex items-center gap-2 text-xs"><span className="w-3 text-slate-500">{s}</span><ProgressBar value={s === 5 ? 78 : s === 4 ? 16 : s === 3 ? 4 : 1} color="success" size="sm" /></div>)}
                  </div>
                </div>
                {mockReviews.map((r) => (
                  <div key={r.name} className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
                    <div className="flex items-center gap-3"><Avatar name={r.name} color={r.color} size="sm" /><div><p className="text-sm font-medium text-slate-900 dark:text-white">{r.name}</p><p className="text-xs text-slate-400">{r.date}</p></div><span className="ml-auto"><Rating value={r.rating} /></span></div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{r.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Purchase card */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Card className="overflow-hidden">
            <CourseThumb course={course} className="h-44 rounded-none" />
            <CardContent className="p-6">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-slate-900 dark:text-white">{formatCurrency(course.price)}</span>
                {course.oldPrice && <><span className="text-lg text-slate-400 line-through">{formatCurrency(course.oldPrice)}</span><Badge variant="danger">Save {Math.round((1 - course.price / course.oldPrice) * 100)}%</Badge></>}
              </div>
              <Button fullWidth size="lg" className="mt-5" onClick={() => enrolled ? navigate(`/learn/${course.id}`) : enroll()} rightIcon={enrolled ? <PlayCircle className="h-4 w-4" /> : undefined}>
                {enrolled ? 'Go to course' : 'Enroll now'}
              </Button>
              <Button variant="outline" fullWidth className="mt-2" leftIcon={<Heart className="h-4 w-4" />} onClick={() => success('Added to wishlist', `${course.title} saved for later.`)}>Add to wishlist</Button>
              <p className="mt-3 text-center text-xs text-slate-400">30-day money-back guarantee</p>
              <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">This course includes</p>
                {[
                  { icon: <PlayCircle className="h-4 w-4" />, text: `${course.duration} on-demand video` },
                  { icon: <FileText className="h-4 w-4" />, text: `${lessons.length} lessons & resources` },
                  { icon: <Infinity className="h-4 w-4" />, text: 'Full lifetime access' },
                  { icon: <Smartphone className="h-4 w-4" />, text: 'Access on mobile and desktop' },
                  { icon: <Award className="h-4 w-4" />, text: 'Certificate of completion' },
                ].map((f) => <div key={f.text} className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300"><span className="text-brand-600 dark:text-brand-400">{f.icon}</span>{f.text}</div>)}
              </div>
              <button onClick={() => { navigator.clipboard?.writeText(window.location.href); success('Link copied', 'Share this course with a friend.'); }} className="mt-5 flex w-full items-center justify-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400"><Share2 className="h-4 w-4" /> Share this course</button>
            </CardContent>
          </Card>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-slate-200 pt-8 dark:border-slate-800">
          <h2 className="mb-5 text-lg font-semibold text-slate-900 dark:text-white">Students also bought</h2>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{related.map((c) => <CourseCard key={c.id} course={c} />)}</div>
        </section>
      )}

    </div>
  );
}
