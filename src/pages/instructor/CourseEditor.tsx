import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2, GripVertical, Save, Eye, CircleHelp, FileText, PlayCircle, Check, ArrowRight } from '@/components/icons';
import { useCourse } from '@/lib/hooks';
import { api } from '@/lib/mockApi';
import { useNotifications } from '@/context/NotificationContext';
import { useAuth } from '@/context/AuthContext';
import { PageHeader } from '@/components/common/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { Skeleton } from '@/components/ui/Skeleton';
import { categories } from '@/data/mockData';
import { cn } from '@/lib/utils';
import type { Course, Lesson, Section } from '@/types';

const gradients = [
  'linear-gradient(135deg, #EC6136 0%, #D98A1E 45%, #EFA62E 100%)',
  'linear-gradient(135deg, #db2777 0%, #D98A1E 55%, #f472b6 100%)',
  'linear-gradient(135deg, #7c3aed 0%, #7FAF72 55%, #a78bfa 100%)',
  'linear-gradient(135deg, #ea580c 0%, #f97316 55%, #fb923c 100%)',
  'linear-gradient(135deg, #0f766e 0%, #7FAF72 55%, #2dd4bf 100%)',
  'linear-gradient(135deg, #0369a1 0%, #0284c7 55%, #38bdf8 100%)',
];

const emptyCourse: Course = {
  id: `c-${Date.now()}`,
  title: '', subtitle: '', description: '', category: 'Development', level: 'Beginner',
  price: 49, rating: 0, reviews: 0, students: 0, lessons: 0, duration: '0h 0m',
  gradient: gradients[0], icon: 'code', tags: [], status: 'draft',
  instructor: { id: 'i1', name: 'Sarah Mitchell', title: 'Senior Product Designer', avatarColor: '#D98A1E', rating: 4.9, students: 18420, courses: 12 },
  updatedAt: new Date().toISOString().slice(0, 10),
  curriculum: [{ id: 's1', title: 'Getting started', lessons: [] }],
  whatYouLearn: [], requirements: [],
};

export default function CourseEditor() {
  const { id } = useParams();
  const isEdit = !!id;
  const { data: existing, isPending } = useCourse(id ?? '');
  const { user } = useAuth();
  const navigate = useNavigate();
  const { success, error } = useNotifications();
  const [tab, setTab] = useState('basics');
  const [form, setForm] = useState<Course>(emptyCourse);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (existing) setForm(existing);
  }, [existing]);

  useEffect(() => {
    if (!isEdit && user) {
      setForm((f) => ({ ...f, instructor: { id: user.id, name: user.name, title: user.title ?? 'Instructor', avatarColor: user.avatarColor, rating: 4.9, students: 0, courses: 0 } }));
    }
  }, [isEdit, user]);

  if (isPending && isEdit) return <div className="space-y-5"><Skeleton className="h-10 w-1/2" /><Skeleton className="h-96 w-full" /></div>;

  const set = <K extends keyof Course>(key: K, value: Course[K]) => setForm((f) => ({ ...f, [key]: value }));
  const setSection = (sectionId: string, updater: (s: Section) => Section) => set('curriculum', (form.curriculum ?? []).map((s) => s.id === sectionId ? updater(s) : s));

  const addSection = () => set('curriculum', [...(form.curriculum ?? []), { id: `s-${Date.now()}`, title: 'New section', lessons: [] }]);
  const addLesson = (sectionId: string) => setSection(sectionId, (s) => ({ ...s, lessons: [...s.lessons, { id: `l-${Date.now()}`, title: 'New lesson', duration: '5:00', type: 'video' }] }));
  const updateLesson = (sectionId: string, lessonId: string, patch: Partial<Lesson>) => setSection(sectionId, (s) => ({ ...s, lessons: s.lessons.map((l) => l.id === lessonId ? { ...l, ...patch } : l) }));
  const removeLesson = (sectionId: string, lessonId: string) => setSection(sectionId, (s) => ({ ...s, lessons: s.lessons.filter((l) => l.id !== lessonId) }));

  const save = async (status?: Course['status']) => {
    if (!form.title.trim()) { error('Title required', 'Please give your course a title before saving.'); setTab('basics'); return; }
    setSaving(true);
    const payload: Course = {
      ...form,
      status: status ?? form.status,
      lessons: form.curriculum?.reduce((a, s) => a + s.lessons.length, 0) ?? 0,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    await api.saveCourse(payload);
    setSaving(false);
    success(status === 'published' ? 'Course published!' : 'Course saved', `${payload.title} has been ${status === 'published' ? 'published' : 'saved'}.`);
    navigate('/instructor/courses');
  };

  return (
    <div className="space-y-6">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 dark:text-slate-400"><ArrowLeft className="h-4 w-4" /> Back to courses</button>
      <PageHeader
        title={isEdit ? 'Edit course' : 'Create a new course'}
        description="Build something your students will love. You can save a draft and come back anytime."
        actions={<>
          <Button variant="outline" leftIcon={<Eye className="h-4 w-4" />} onClick={() => navigate(`/course/${form.id}`)}>Preview</Button>
          <Button variant="outline" leftIcon={<Save className="h-4 w-4" />} loading={saving} onClick={() => save('draft')}>Save draft</Button>
          <Button leftIcon={<Check className="h-4 w-4" />} loading={saving} onClick={() => save('published')}>Publish</Button>
        </>}
      />

      <Tabs items={[
        { id: 'basics', label: 'Course details', icon: <CircleHelp className="h-4 w-4" /> },
        { id: 'curriculum', label: 'Curriculum', icon: <PlayCircle className="h-4 w-4" />, count: form.curriculum?.reduce((a, s) => a + s.lessons.length, 0) },
        { id: 'settings', label: 'Settings', icon: <FileText className="h-4 w-4" /> },
      ]} active={tab} onChange={setTab} />

      {tab === 'basics' && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card>
              <CardHeader><CardTitle>Course details</CardTitle></CardHeader>
              <CardContent className="space-y-5">
                <Input label="Course title" placeholder="e.g. Complete React Development Bootcamp" value={form.title} onChange={(e) => set('title', e.target.value)} required />
                <Input label="Short description" placeholder="A one-line summary that appears on course cards" value={form.subtitle} onChange={(e) => set('subtitle', e.target.value)} />
                <Textarea label="Full description" placeholder="Describe what students will learn…" rows={5} value={form.description} onChange={(e) => set('description', e.target.value)} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Select label="Category" value={form.category} onChange={(e) => set('category', e.target.value)} options={categories.filter((c) => c !== 'All').map((c) => ({ value: c, label: c }))} />
                  <Select label="Level" value={form.level} onChange={(e) => set('level', e.target.value as Course['level'])} options={[{ value: 'Beginner', label: 'Beginner' }, { value: 'Intermediate', label: 'Intermediate' }, { value: 'Advanced', label: 'Advanced' }]} />
                </div>
                <Input label="Price (USD)" type="number" min={0} value={form.price} onChange={(e) => set('price', Number(e.target.value))} />
                <Input label="Tags" placeholder="React, TypeScript, Frontend (comma separated)" value={form.tags.join(', ')} onChange={(e) => set('tags', e.target.value.split(',').map((t) => t.trim()).filter(Boolean))} hint="Separate tags with commas" />
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>What students will learn</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {(form.whatYouLearn ?? []).map((item, i) => (
                  <div key={i} className="flex gap-2"><Input value={item} onChange={(e) => set('whatYouLearn', (form.whatYouLearn ?? []).map((x, j) => j === i ? e.target.value : x))} /><Button variant="ghost" size="icon" onClick={() => set('whatYouLearn', (form.whatYouLearn ?? []).filter((_, j) => j !== i))}><Trash2 className="h-4 w-4 text-rose-500" /></Button></div>
                ))}
                <Button variant="soft" size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={() => set('whatYouLearn', [...(form.whatYouLearn ?? []), ''])}>Add learning outcome</Button>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Course thumbnail</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="flex h-40 items-center justify-center rounded-xl text-white" style={{ background: form.gradient }}><span className="text-sm font-semibold drop-shadow">Your course thumbnail</span></div>
                <div className="grid grid-cols-6 gap-2">
                  {gradients.map((g) => <button key={g} onClick={() => set('gradient', g)} className={cn('h-10 rounded-lg border-2 transition', form.gradient === g ? 'border-brand-600 scale-105' : 'border-transparent')} style={{ background: g }} aria-label="Choose colour" />)}
                </div>
                <p className="text-xs text-slate-400">Choose a colour that represents your course. You can upload a custom image later.</p>
              </CardContent>
            </Card>
            <Card className="border-brand-200 bg-brand-50/50 dark:border-brand-900 dark:bg-brand-950/20">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 text-brand-700 dark:text-brand-300"><CircleHelp className="h-4 w-4" /><p className="text-sm font-semibold">Course checklist</p></div>
                <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  {[
                    { label: 'Add a compelling title', done: !!form.title },
                    { label: 'Write a short description', done: !!form.subtitle },
                    { label: 'Add at least one lesson', done: (form.curriculum?.reduce((a, s) => a + s.lessons.length, 0) ?? 0) > 0 },
                    { label: 'Set a price', done: form.price > 0 },
                  ].map((c) => <li key={c.label} className="flex items-center gap-2"><span className={cn('flex h-4 w-4 items-center justify-center rounded-full', c.done ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700')}>{c.done && <Check className="h-3 w-3" />}</span>{c.label}</li>)}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {tab === 'curriculum' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between"><p className="text-sm text-slate-500 dark:text-slate-400">Organise your content into sections and lessons.</p><Button variant="outline" size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={addSection}>Add section</Button></div>
          {(form.curriculum ?? []).map((section, si) => (
            <Card key={section.id}>
              <CardHeader className="flex-row items-center gap-3">
                <GripVertical className="h-5 w-5 text-slate-300" />
                <div className="flex-1"><Input value={section.title} onChange={(e) => setSection(section.id, (s) => ({ ...s, title: e.target.value }))} className="border-0 bg-transparent p-0 text-base font-semibold shadow-none focus:ring-0" /></div>
                <Badge variant="neutral">{section.lessons.length} lessons</Badge>
                <Button variant="ghost" size="icon" onClick={() => set('curriculum', (form.curriculum ?? []).filter((s) => s.id !== section.id))}><Trash2 className="h-4 w-4 text-rose-500" /></Button>
              </CardHeader>
              <CardContent className="space-y-2">
                {section.lessons.length === 0 && <p className="py-4 text-center text-sm text-slate-400">No lessons yet. Add your first lesson below.</p>}
                {section.lessons.map((l, li) => (
                  <div key={l.id} className="flex flex-col gap-2 rounded-lg border border-slate-200 p-3 sm:flex-row sm:items-center dark:border-slate-700">
                    <GripVertical className="hidden h-4 w-4 text-slate-300 sm:block" />
                    <span className="text-xs text-slate-400">{si + 1}.{li + 1}</span>
                    <Input value={l.title} onChange={(e) => updateLesson(section.id, l.id, { title: e.target.value })} className="flex-1" />
                    <div className="w-24"><Select value={l.type} onChange={(e) => updateLesson(section.id, l.id, { type: e.target.value as Lesson['type'] })} options={[{ value: 'video', label: 'Video' }, { value: 'article', label: 'Article' }, { value: 'quiz', label: 'Quiz' }]} /></div>
                    <Input value={l.duration} onChange={(e) => updateLesson(section.id, l.id, { duration: e.target.value })} className="w-20" />
                    <Button variant="ghost" size="icon" onClick={() => removeLesson(section.id, l.id)}><Trash2 className="h-4 w-4 text-rose-500" /></Button>
                  </div>
                ))}
                <Button variant="soft" size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={() => addLesson(section.id)}>Add lesson</Button>
              </CardContent>
            </Card>
          ))}
          <Button variant="outline" fullWidth leftIcon={<Plus className="h-4 w-4" />} onClick={addSection}>Add another section</Button>
        </div>
      )}

      {tab === 'settings' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Publishing</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <Select label="Course status" value={form.status} onChange={(e) => set('status', e.target.value as Course['status'])} options={[{ value: 'draft', label: 'Draft' }, { value: 'pending', label: 'Submit for review' }, { value: 'published', label: 'Published' }, { value: 'archived', label: 'Archived' }]} />
              <p className="text-xs text-slate-400">Published courses are visible to all students. Drafts are only visible to you.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Requirements</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {(form.requirements ?? []).map((r, i) => <div key={i} className="flex gap-2"><Input value={r} onChange={(e) => set('requirements', (form.requirements ?? []).map((x, j) => j === i ? e.target.value : x))} /><Button variant="ghost" size="icon" onClick={() => set('requirements', (form.requirements ?? []).filter((_, j) => j !== i))}><Trash2 className="h-4 w-4 text-rose-500" /></Button></div>)}
              <Button variant="soft" size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={() => set('requirements', [...(form.requirements ?? []), ''])}>Add requirement</Button>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="flex justify-end gap-2 border-t border-slate-200 pt-6 dark:border-slate-800">
        <Button variant="outline" onClick={() => save('draft')} loading={saving}>Save draft</Button>
        <Button onClick={() => save('published')} loading={saving} rightIcon={<ArrowRight className="h-4 w-4" />}>Publish course</Button>
      </div>
    </div>
  );
}
