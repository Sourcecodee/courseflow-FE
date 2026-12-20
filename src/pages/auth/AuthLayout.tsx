import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export function AuthLayout({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-white dark:bg-slate-950">
      {/* Brand panel */}
      <div className="relative hidden w-[46%] flex-col justify-between overflow-hidden bg-brand-600 p-12 text-white lg:flex">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 80% 0%, rgba(255,255,255,0.18), transparent 55%)' }} />
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

        <Link to="/login" className="relative flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
            <GraduationCap className="h-6 w-6" />
          </span>
          <span className="text-xl font-bold tracking-tight">CourseFlow</span>
        </Link>

        <div className="relative max-w-md">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight">Learn without limits.</h2>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            A calm, focused space for courses, lessons and progress — built for people who want to keep growing.
          </p>
        </div>

        <p className="relative text-xs text-white/50">Trusted by 12,000+ learners worldwide</p>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 flex-col px-6 py-10 sm:px-12 lg:px-16">
        <div className="flex items-center gap-2.5 lg:hidden">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white"><GraduationCap className="h-5 w-5" /></span>
          <Link to="/login" className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Course<span className="text-brand-600">Flow</span></Link>
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{title}</h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">{footer}</div>}
        </div>
        <p className="text-center text-xs text-slate-400">© 2026 CourseFlow. All rights reserved.</p>
      </div>
    </div>
  );
}
