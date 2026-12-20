import { Link } from 'react-router-dom';
import { Award, Download, Share2, CheckCircle2, ExternalLink, Medal, Sparkles } from 'lucide-react';
import { useCertificates, useCourses } from '@/lib/hooks';
import { useNotifications } from '@/context/NotificationContext';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { formatDate } from '@/lib/utils';

export default function Certificates() {
  const certificatesQ = useCertificates();
  const coursesQ = useCourses();
  const { success } = useNotifications();

  if (certificatesQ.isPending || coursesQ.isPending) return <div className="grid gap-6 md:grid-cols-2">{[1,2].map((i) => <SkeletonCard key={i} />)}</div>;
  if (certificatesQ.isError || coursesQ.isError) return <ErrorState onRetry={() => { certificatesQ.refetch(); coursesQ.refetch(); }} />;

  const certificates = certificatesQ.data ?? [];
  const courses = coursesQ.data ?? [];

  return (
    <div className="space-y-6">
      <PageHeader title="My certificates" description="Celebrate your achievements and share what you've learned." actions={<Badge variant="success" className="px-3 py-1.5"><Award className="h-3.5 w-3.5" /> {certificates.length} earned</Badge>} />

      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-indigo-700 p-7 text-white">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        <Sparkles className="absolute -right-6 -top-6 h-40 w-40 text-white/10" />
        <div className="relative"><span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm"><Medal className="h-3.5 w-3.5" /> Keep learning, keep growing</span><h2 className="mt-3 text-2xl font-semibold">Your achievements, all in one place</h2><p className="mt-2 max-w-xl text-sm text-white/75">Every certificate represents hours of dedication. Download them, add them to your résumé, or share your success with the world.</p></div>
      </div>

      {certificates.length === 0 ? (
        <EmptyState icon={<Award className="h-7 w-7" />} title="No certificates yet" description="Complete a course to earn your first certificate." action={<Link to="/my-learning"><Button>View my learning</Button></Link>} />
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {certificates.map((cert) => {
            const course = courses.find((c) => c.id === cert.courseId);
            return (
              <div key={cert.id} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-1 shadow-card transition-shadow hover:shadow-card-hover dark:border-slate-800 dark:bg-slate-900">
                <div className="relative overflow-hidden rounded-xl border-2 border-dashed border-brand-200 bg-gradient-to-br from-slate-50 to-brand-50/50 p-6 dark:border-brand-900/60 dark:from-slate-900 dark:to-brand-950/20">
                  <div className="absolute inset-3 rounded-lg border border-brand-100 dark:border-brand-900/40" />
                  <div className="relative text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg"><Award className="h-7 w-7" /></div>
                    <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">Certificate of completion</p>
                    <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">Alex Johnson</h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">has successfully completed</p>
                    <p className="mt-2 text-base font-semibold text-brand-700 dark:text-brand-300">{course?.title}</p>
                    <div className="mx-auto mt-4 flex items-center gap-1.5 justify-center text-xs text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="h-3.5 w-3.5" /> {cert.grade}</div>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-400 dark:border-slate-700"><span>Issued {formatDate(cert.issuedAt)}</span><span className="font-mono">{cert.credentialId}</span></div>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-4">
                  <Button size="sm" leftIcon={<Download className="h-4 w-4" />} onClick={() => success('Downloading certificate', `${course?.title} certificate PDF.`)}>Download</Button>
                  <Button size="sm" variant="outline" leftIcon={<Share2 className="h-4 w-4" />} onClick={() => success('Link copied', 'Share your achievement with others.')}>Share</Button>
                  <button onClick={() => success('Certificate verified', 'This credential is authentic.')} className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-brand-600 dark:text-slate-400"><ExternalLink className="h-3.5 w-3.5" /> Verify</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
