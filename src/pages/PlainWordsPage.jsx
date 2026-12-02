import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, BookOpenText, ArrowRight, RotateCcw } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/compassData';
import Breadcrumbs from '../components/Breadcrumbs';
import VerificationBadge from '../components/VerificationBadge';
import FallbackSupportCard from '../components/FallbackSupportCard';

export default function PlainWordsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const setQuery = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-6 animate-fade-in">
      <Breadcrumbs
        items={[{ label: 'Plain Words' }]}
        backTo="/"
        backLabel="Back to Home"
      />

      {/* Header & Search */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs space-y-4">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#0F294A] border border-blue-200">
            <BookOpenText className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-[#0F294A] sm:text-3xl">
              Plain Words – Simple Student Glossary
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Confusing college and office words explained in simple English with everyday
              examples.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <label htmlFor="glossary-search" className="sr-only">
              Search glossary terms
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="glossary-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms like RMS, UMS, attendance, follow-up..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"
            />
          </div>
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Show All</span>
            </button>
          )}
        </div>
      </section>

      {/* Glossary Cards */}
      {filteredTerms.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900">
            No glossary term found for &ldquo;{query}&rdquo;
          </p>
          <p className="text-sm text-slate-600">
            Try clearing your search or contact the general student help desk for clarification.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="rounded-xl bg-[#0F294A] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a3d6b]"
          >
            View All Glossary Terms
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredTerms.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-[#0F294A]">{item.term}</h2>
                  {item.needsVerification && <VerificationBadge />}
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  <strong className="font-semibold text-slate-900">Meaning: </strong>
                  {item.meaning}
                </p>

                {item.example && (
                  <div className="rounded-xl border border-blue-100 bg-blue-50/60 px-3.5 py-2.5 text-sm text-slate-700">
                    <strong className="font-semibold text-[#0F294A]">Example: </strong>
                    <span>{item.example}</span>
                  </div>
                )}
              </div>

              {item.relatedRoute && (
                <div className="border-t border-slate-100 pt-3">
                  <Link
                    to={item.relatedRoute}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900"
                  >
                    <span>See related guidance</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      <FallbackSupportCard compact />
    </div>
  );
}
