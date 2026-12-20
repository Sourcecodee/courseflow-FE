import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CircleHelp, Clock, ListChecks, Play, RotateCcw } from '@/components/icons';
import { useQuizzes, useCourses, useQuizDetail, queryKeys } from '@/lib/hooks';
import { endpoints } from '@/lib/endpoints';
import { useNotifications } from '@/context/NotificationContext';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

export default function Quizzes() {
  const quizzesQ = useQuizzes();
  const coursesQ = useCourses();
  const { success, error } = useNotifications();
  const queryClient = useQueryClient();
  const [active, setActive] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const quizQ = useQuizDetail(active ?? '');

  const attemptMutation = useMutation({
    mutationFn: ({ id, answers }: { id: string; answers: string[] }) => endpoints.attemptQuiz(id, answers),
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.quizzes });
      success('Quiz submitted!', `You scored ${result.score}% (${result.correct}/${result.total} correct).`);
      setActive(null);
    },
    onError: () => error('Could not submit quiz', 'Please try again.'),
  });
  const takeQuiz = () => {
    if (!selected) return;
    const response = (quizQ.data?.questions ?? []).map((_, i) => answers[i] ?? '');
    attemptMutation.mutate({ id: selected.id, answers: response });
  };
  const openQuiz = (id: string) => { setAnswers({}); setActive(id); };

  if (quizzesQ.isPending || coursesQ.isPending) return <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{[1,2,3].map((i) => <Card key={i} className="h-56 animate-pulse p-6" />)}</div>;
  if (quizzesQ.isError || coursesQ.isError) return <ErrorState onRetry={() => { quizzesQ.refetch(); coursesQ.refetch(); }} />;

  const quizzes = quizzesQ.data ?? [];
  const courses = coursesQ.data ?? [];
  const selected = quizzes.find((q) => q.id === active);

  return (
    <div className="space-y-6">
      <PageHeader title="Quizzes" description="Test your knowledge and track how far you've come." actions={<Badge variant="brand" className="px-3 py-1.5"><CircleHelp className="h-3.5 w-3.5" /> {quizzes.length} available</Badge>} />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="p-5"><div className="flex items-center gap-3"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{quizzes.length}</p><p className="text-xs text-slate-500">Total quizzes</p></div></div></Card>
        <Card className="p-5"><div className="flex items-center gap-3"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{quizzes.filter((q) => q.status === 'completed').length}</p><p className="text-xs text-slate-500">Completed</p></div></div></Card>
        <Card className="p-5"><div className="flex items-center gap-3"><div><p className="text-2xl font-semibold text-slate-900 dark:text-white">{quizzes.filter((q) => q.bestScore).reduce((a, q) => a + (q.bestScore ?? 0), 0) / Math.max(1, quizzes.filter((q) => q.bestScore).length)}%</p><p className="text-xs text-slate-500">Average best score</p></div></div></Card>
      </div>

      {quizzes.length === 0 ? <EmptyState title="No quizzes available" description="Quizzes for your courses will appear here." /> : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {quizzes.map((q) => {
            const course = courses.find((c) => c.id === q.courseId);
            return (
              <Card key={q.id} className="flex flex-col p-6">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400"><CircleHelp className="h-5 w-5" /></span>
                  <Badge variant={q.status === 'completed' ? 'success' : q.status === 'in_progress' ? 'warning' : 'neutral'}>{q.status.replace('_', ' ')}</Badge>
                </div>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{q.title}</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{course?.title}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-slate-400"><span className="flex items-center gap-1.5"><ListChecks className="h-3.5 w-3.5" /> {q.questions} questions</span><span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {q.duration}</span></div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                  <div>
                    {q.bestScore ? <p className="text-xs text-slate-400">Best score <span className="font-semibold text-emerald-600 dark:text-emerald-400">{q.bestScore}%</span></p> : <p className="text-xs text-slate-400">Not attempted yet</p>}
                    <p className="mt-0.5 text-xs text-slate-400">{q.attempts} attempt{q.attempts === 1 ? '' : 's'}</p>
                  </div>
                  <Button size="sm" variant={q.status === 'completed' ? 'outline' : 'primary'} leftIcon={q.status === 'completed' ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />} onClick={() => openQuiz(q.id)}>
                    {q.status === 'completed' ? 'Retake' : 'Start'}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={!!selected} onClose={() => setActive(null)} title={selected?.title ?? ''} description={`${selected?.questions} questions · ${selected?.duration} time limit`} size="lg" footer={<><Button variant="outline" onClick={() => setActive(null)}>Cancel</Button><Button onClick={takeQuiz}>Submit answers</Button></>}>
        <div className="space-y-5">
          {(quizQ.data?.questions ?? []).map((question, i) => (
            <div key={question.id}>
              <p className="text-sm font-medium text-slate-900 dark:text-white">{i + 1}. {question.prompt}</p>
              <div className="mt-2 space-y-1.5">
                {question.options.map((option) => (
                  <label key={option} className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:border-brand-300 dark:border-slate-700 dark:text-slate-300">
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={option}
                      checked={answers[i] === option}
                      onChange={() => setAnswers((current) => ({ ...current, [i]: option }))}
                      className="text-brand-600 focus:ring-brand-500"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
