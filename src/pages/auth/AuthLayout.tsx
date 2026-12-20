import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap } from '@/components/icons';

export function AuthLayout({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="h-screen overflow-hidden bg-[#F1F8F4] dark:bg-[#1E2823]">
      <div className="grid h-full w-full md:grid-cols-[1fr_1fr]">
        {/* Editorial panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-[#D9552C] bg-[#EF6A3D] px-10 py-9 md:flex xl:px-14 dark:border-[#5A2B1D] dark:bg-[#7A3320]">
          <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full border border-white/25" />
          <div className="absolute -right-16 bottom-10 h-56 w-56 rounded-full border border-white/25" />

          <div className="relative flex items-center justify-between">
            <Link to="/login" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/50 text-white dark:text-white"><GraduationCap className="h-5 w-5" /></span>
              <span className="text-base font-semibold tracking-tight text-white">CourseFlow</span>
            </Link>
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/70 dark:text-white/70">Learning system</span>
          </div>

          <div className="relative max-w-lg pb-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/80 dark:text-white/80">A quieter way to grow</p>
            <h2 className="display-title mt-4 text-[3.4rem] leading-[1.03] text-white xl:text-[3.9rem] xl:leading-[1.03] dark:text-white">
              Small steps,<br />
              <span className="italic text-[#FFE08A] dark:text-[#FFE08A]">real</span>{' '}
              <span className="relative inline-block">
                mastery
                <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none" preserveAspectRatio="none">
                  <path d="M2 5.5C48 2.5 142 2 198 4.5" stroke="#B86D15" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/85 dark:text-white/80">
              Courses, lessons and progress, kept in one calm place. Come back whenever you're ready — your work will be here.
            </p>
          </div>

          <div className="relative flex items-center justify-between border-t border-white/25 pt-4 text-[11px] text-white/70 dark:border-[#5A2B1D] dark:text-white/70">
            <span>01 / 04 — Member access</span>
            <span>Made for curious minds</span>
          </div>
        </div>

        {/* Form panel — plain, quiet, sized to the viewport */}
        <div className="flex h-full min-h-0 flex-col justify-center bg-[#FFFFFF] px-7 py-9 md:px-10 xl:px-14 dark:bg-[#2E2720]">
          <div className="mb-8 flex items-center justify-between md:hidden">
            <Link to="/login" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-600 text-brand-600"><GraduationCap className="h-4 w-4" /></span>
              <span className="text-sm font-semibold tracking-tight">CourseFlow</span>
            </Link>
          </div>

          <div className="scrollbar-thin mx-auto flex w-full max-w-[380px] min-h-0 flex-1 flex-col justify-center overflow-hidden">
            <h1 className="display-title text-[2rem] leading-tight text-slate-900 dark:text-slate-50">{title}</h1>
            <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{subtitle}</p>
            <div className="mt-6">{children}</div>
            {footer && <div className="mt-3 text-xs text-slate-500 dark:text-slate-400">{footer}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
