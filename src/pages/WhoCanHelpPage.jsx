import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ArrowRight, UserCheck, Info, RotateCcw } from 'lucide-react';
import { CATEGORIES, DIRECTORY_TOPICS, PROJECT_META } from '../data/compassData';
import Breadcrumbs from '../components/Breadcrumbs';
import CategoryIcon from '../components/CategoryIcon';
import VerificationBadge from '../components/VerificationBadge';
import FallbackSupportCard from '../components/FallbackSupportCard';

export default function WhoCanHelpPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const query = searchParams.get('q') || '';

  const setCategory = (categoryId) => {
    const next = new URLSearchParams(searchParams);
    if (categoryId === 'all') {
      next.delete('category');
    } else {
      next.set('category', categoryId);
    }
    setSearchParams(next, { replace: true });
  };

  const setQuery = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredTopics = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return DIRECTORY_TOPICS.filter((topic) => {
      const matchesCategory =
        activeCategory === 'all' || topic.categoryId === activeCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;

      const catName =
        CATEGORIES.find((c) => c.id === topic.categoryId)?.name.toLowerCase() || '';
      return (
        topic.title.toLowerCase().includes(normalized) ||
        topic.shortSummary.toLowerCase().includes(normalized) ||
        topic.suggestedFirstContact.toLowerCase().includes(normalized) ||
        catName.includes(normalized) ||
        topic.keywords.some((kw) => kw.toLowerCase().includes(normalized))
      );
    });
  }, [activeCategory, query]);

  const activeCategoryObj = CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <div className="space-y-6 animate-fade-in">
      <Breadcrumbs items={[{ label: 'Who Can Help' }]} backTo="/" backLabel="Back to Home" />

      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold text-[#0F294A] sm:text-3xl">
              Your First Contact – Who Can Help?
            </h1>
            <p className="text-sm text-slate-600 sm:text-base max-w-2xl">
              Select a topic below to see the suggested first contact, what to explain, and what
              details to keep ready.
            </p>
          </div>
          <VerificationBadge />
        </div>

        <div className="flex items-start gap-2.5 rounded-xl border border-blue-100 bg-blue-50/70 px-3.5 py-2.5 text-xs sm:text-sm text-slate-700">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
          <span>{PROJECT_META.prototypeNotice}</span>
        </div>

        {/* Search Input */}
        <div className="relative">
          <label htmlFor="directory-search" className="sr-only">
            Search your problem
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="directory-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your problem..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"
          />
        </div>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter problems by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setCategory('all')}
            aria-pressed={activeCategory === 'all'}
            className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition ${
              activeCategory === 'all'
                ? 'bg-[#0F294A] text-white shadow-2xs'
                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              aria-pressed={activeCategory === cat.id}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition ${
                activeCategory === cat.id
                  ? 'bg-[#0F294A] text-white shadow-2xs'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <CategoryIcon name={cat.iconName} className="h-3.5 w-3.5" />
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <p>
          Showing <strong className="text-slate-900">{filteredTopics.length}</strong>{' '}
          {filteredTopics.length === 1 ? 'topic' : 'topics'}
          {activeCategoryObj ? ` in ${activeCategoryObj.name}` : ''}
          {query.trim() ? ` matching "${query.trim()}"` : ''}
        </p>

        {(activeCategory !== 'all' || query.trim() !== '') && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* Directory Grid */}
      {filteredTopics.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900">
            No matching problem guide found
          </p>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Try another keyword, switch back to All Categories, or use the Help Desk fallback
            guidance below.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F294A] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a3d6b]"
          >
            <span>Show All Topics</span>
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredTopics.map((topic) => {
            const cat = CATEGORIES.find((c) => c.id === topic.categoryId);
            return (
              <Link
                key={topic.id}
                to={`/who-can-help/${topic.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${cat?.colorClasses}`}
                    >
                      <CategoryIcon name={cat?.iconName} className="h-3.5 w-3.5" />
                      <span>{cat?.name}</span>
                    </span>
                    {topic.needsVerification && <VerificationBadge />}
                  </div>

                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 group-hover:text-[#0F294A]">
                      {topic.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">{topic.shortSummary}</p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs sm:text-sm text-slate-700">
                    <div className="flex items-start gap-2">
                      <UserCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0F294A]"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-semibold text-[#0F294A]">
                          Suggested first contact:{' '}
                        </span>
                        <span>{topic.suggestedFirstContact}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm font-semibold text-blue-700">
                  <span>Open guidance details</span>
                  <ArrowRight
                    className="h-4 w-4 transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Fallback Support Card */}
      <FallbackSupportCard />
    </div>
  );
}
