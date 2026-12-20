import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap } from '@/components/icons';

export function AuthLayout({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="h-screen overflow-hidden bg-[#F3E0CC] dark:bg-[#1E1915]">
      <div className="grid h-full w-full md:grid-cols-[1fr_1fr]">
        {/* Editorial panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-[#C28F63] bg-[#D9A87C] px-10 py-9 md:flex xl:px-14 dark:border-[#3A2B21] dark:bg-[#2E2119]">
          <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full border border-white/30" />
          <div className="absolute -right-16 bottom-10 h-56 w-56 rounded-full border border-white/30" />

          <div className="relative flex items-center justify-between">
            <Link to="/login" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-600 text-brand-600 dark:text-brand-300"><GraduationCap className="h-5 w-5" /></span>
              <span className="text-base font-semibold tracking-tight">CourseFlow</span>
            </Link>
            <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#6E5746] dark:text-slate-400">Learning system</span>
          </div>

          <div className="relative max-w-lg pb-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-brand-700 dark:text-brand-300">A quieter way to grow</p>
            <h2 className="display-title mt-4 text-[3.4rem] leading-[1.03] text-slate-900 xl:text-[3.9rem] xl:leading-[1.03] dark:text-slate-50">
              Small steps,<br />
              <span className="italic text-brand-700 dark:text-brand-300">real</span>{' '}
              <span className="relative inline-block">
                mastery
                <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none" preserveAspectRatio="none">
                  <path d="M2 5.5C48 2.5 142 2 198 4.5" stroke="#B86D15" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#5B4636] dark:text-slate-300">
              Courses, lessons and progress, kept in one calm place. Come back whenever you're ready — your work will be here.
            </p>
          </div>

          <div className="relative flex items-center justify-between border-t border-[#C28F63] pt-4 text-[11px] text-[#6E5746] dark:border-[#4A382C] dark:text-slate-400">
            <span>01 / 04 — Member access</span>
            <span>Made for curious minds</span>
          </div>
        </div>

        {/* Form panel — plain, quiet, sized to the viewport */}
        <div className="flex h-full min-h-0 flex-col justify-center bg-[#FDF7EF] px-7 py-9 md:px-10 xl:px-14 dark:bg-[#262019]">
          <div className="mb-8 flex items-center justify-between md:hidden">
            <Link to="/login" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-600 text-brand-600"><GraduationCap className="h-4 w-4" /></span>
              <span className="text-sm font-semibold tracking-tight">CourseFlow</span>
            </Link>
          </div>

          <div className="scrollbar-thin mx-auto flex w-full max-w-[340px] min-h-0 flex-1 flex-col justify-center overflow-y-auto">
            <h1 className="display-title text-[2.15rem] leading-tight text-slate-900 dark:text-slate-50">{title}</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{subtitle}</p>
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-6 text-sm text-slate-500 dark:text-slate-400">{footer}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
