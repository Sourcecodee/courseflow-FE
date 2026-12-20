import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Grid2X2, List, X, BookOpen } from '@/components/icons';
import { useCourses } from '@/lib/hooks';
import { useCategories } from '@/lib/hooks';
import { PageHeader } from '@/components/common/PageHeader';
import { ErrorState } from '@/components/common/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { CourseCard } from '@/components/course/CourseCard';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Select } from '@/components/ui/Input';
import { Pagination } from '@/components/ui/Pagination';
import { cn } from '@/lib/utils';
import type { CourseLevel } from '@/types';

const levels: Array<'All' | CourseLevel> = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function Discover() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState<'All' | CourseLevel>('All');
  const [sort, setSort] = useState('popular');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);
  const perPage = 6;

  const { data: courses = [], isPending, isError, refetch } = useCourses();
  const { data: categoryList = [] } = useCategories();
  const categories = ['All', ...categoryList];

  useEffect(() => { setPage(1); }, [query, category, level, sort]);
  useEffect(() => { setQuery(params.get('q') ?? ''); }, [params]);

  const filtered = useMemo(() => {
    let result = courses.filter((c) => {
      const q = query.toLowerCase().trim();
      const matchQuery = !q || `${c.title} ${c.subtitle} ${c.category} ${c.tags.join(' ')} ${c.instructor.name}`.toLowerCase().includes(q);
      return matchQuery && (category === 'All' || c.category === category) && (level === 'All' || c.level === level);
    });
    result = [...result].sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'newest') return b.updatedAt.localeCompare(a.updatedAt);
      if (sort === 'price-low') return a.price - b.price;
      return b.students - a.students;
    });
    return result;
  }, [courses, query, category, level, sort]);

  const pageData = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));

  const updateQuery = (value: string) => {
    setQuery(value);
    const next = new URLSearchParams(params);
    if (value) next.set('q', value); else next.delete('q');
    setParams(next, { replace: true });
  };

  const clearFilters = () => { updateQuery(''); setCategory('All'); setLevel('All'); setSort('popular'); };
  const hasFilters = query || category !== 'All' || level !== 'All' || sort !== 'popular';

  return (
    <div className="space-y-6">
      <PageHeader
        title="Discover courses"
        description="Explore thousands of courses taught by industry experts."
        actions={<Badge variant="brand" className="px-3 py-1.5"><BookOpen className="h-3.5 w-3.5" /> {courses.length} courses available</Badge>}
      />

      {/* Search & toolbar */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
              placeholder="Search by title, topic or instructor…"
              className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50/60 pl-10 pr-10 text-sm outline-none transition focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-800/60 dark:focus:bg-slate-900"
            />
            {query && <button onClick={() => updateQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"><X className="h-4 w-4" /></button>}
          </div>
          <div className="flex gap-2">
            <div className="w-full sm:w-40"><Select value={sort} onChange={(e) => setSort(e.target.value)} options={[
              { value: 'popular', label: 'Most popular' },
              { value: 'rating', label: 'Highest rated' },
              { value: 'newest', label: 'Newest first' },
              { value: 'price-low', label: 'Price: low to high' },
            ]} /></div>
            <div className="hidden items-center gap-1 rounded-lg border border-slate-200 p-1 sm:flex dark:border-slate-700">
              <button onClick={() => setView('grid')} className={cn('rounded-md p-1.5', view === 'grid' ? 'bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400' : 'text-slate-400 hover:text-slate-600')} aria-label="Grid view"><Grid2X2 className="h-4 w-4" /></button>
              <button onClick={() => setView('list')} className={cn('rounded-md p-1.5', view === 'list' ? 'bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-400' : 'text-slate-400 hover:text-slate-600')} aria-label="List view"><List className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          <span className="mr-1 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"><SlidersHorizontal className="h-3.5 w-3.5" /> Category</span>
          {categories.map((cat) => (
            <button key={cat} onClick={() => setCategory(cat)} className={cn('rounded-full px-3 py-1.5 text-xs font-medium transition', category === cat ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700')}>{cat}</button>
          ))}
          {hasFilters && <button onClick={clearFilters} className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-rose-500 hover:text-rose-600"><X className="h-3.5 w-3.5" /> Clear filters</button>}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500 dark:text-slate-400"><span className="font-semibold text-slate-900 dark:text-white">{filtered.length}</span> courses found</p>
        <div className="flex gap-1.5 sm:hidden">
          {levels.map((l) => <button key={l} onClick={() => setLevel(l)} className={cn('rounded-full px-2.5 py-1 text-xs', level === l ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-500 dark:bg-slate-800')}>{l}</button>)}
        </div>
      </div>

      {isPending ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}</div>
      ) : isError ? (
        <ErrorState onRetry={refetch} />
      ) : filtered.length === 0 ? (
        <EmptyState title="No courses found" description="Try adjusting your search or filters to find what you're looking for." action={<Button variant="outline" onClick={clearFilters}>Clear all filters</Button>} />
      ) : (
        <>
          <div className={view === 'grid' ? 'grid gap-5 sm:grid-cols-2 xl:grid-cols-3' : 'space-y-4'}>
            {pageData.map((c) => <CourseCard key={c.id} course={c} variant={view} />)}
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900">
            <Pagination page={page} totalPages={totalPages} onPageChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} total={filtered.length} perPage={perPage} />
          </div>
        </>
      )}
    </div>
  );
}
