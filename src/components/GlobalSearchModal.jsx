import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  ArrowRight,
  Compass,
  BookOpen,
  FileCheck2,
  ClipboardList,
  MessageSquareText,
} from 'lucide-react';
import { CATEGORIES, DIRECTORY_TOPICS, GLOSSARY_TERMS } from '../data/compassData';
import CategoryIcon from './CategoryIcon';

const GUIDANCE_PAGES = [
  {
    id: 'page-home',
    title: 'Home – Start Here',
    subtitle: 'Overview, how Help Compass works, and quick category shortcuts',
    route: '/',
    keywords: ['home', 'start', 'overview', 'fresher', '15 days'],
  },
  {
    id: 'page-who-can-help',
    title: 'Who Can Help – Your First Contact',
    subtitle: 'Browse problem categories and suggested first contacts',
    route: '/who-can-help',
    keywords: ['contact', 'directory', 'who can help', 'department', 'office'],
  },
  {
    id: 'page-what-happens-next',
    title: 'What Happens Next – Understand the Process',
    subtitle: 'Step-by-step guidance on raising a formal request and following up',
    route: '/what-happens-next',
    keywords: ['process', 'raise request', 'rms', 'while you wait', 'follow up', 'steps'],
  },
  {
    id: 'page-my-request',
    title: 'My Request – Personal Request Tracker',
    subtitle: 'Save personal request notes, reference numbers, and follow-up dates',
    route: '/my-request',
    keywords: ['tracker', 'my request', 'reference number', 'status', 'follow up', 'notes'],
  },
  {
    id: 'page-plain-words',
    title: 'Plain Words – Simple Student Glossary',
    subtitle: 'Easy-English explanations for RMS, UMS, LPU Touch, and college terms',
    route: '/plain-words',
    keywords: ['glossary', 'plain words', 'terms', 'meaning', 'rms', 'ums'],
  },
];

export default function GlobalSearchModal({ isOpen, onClose, initialQuery = '' }) {
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery(initialQuery);
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 30);
      return () => clearTimeout(timer);
    }
  }, [isOpen, initialQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const normalized = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!normalized) {
      return {
        categories: CATEGORIES.slice(0, 4),
        topics: DIRECTORY_TOPICS.slice(0, 4),
        glossary: GLOSSARY_TERMS.slice(0, 3),
        pages: GUIDANCE_PAGES,
      };
    }

    const categories = CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(normalized) ||
        cat.description.toLowerCase().includes(normalized)
    );

    const topics = DIRECTORY_TOPICS.filter((topic) => {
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

    const glossary = GLOSSARY_TERMS.filter(
      (item) =>
        item.term.toLowerCase().includes(normalized) ||
        item.meaning.toLowerCase().includes(normalized) ||
        item.example.toLowerCase().includes(normalized)
    );

    const pages = GUIDANCE_PAGES.filter(
      (page) =>
        page.title.toLowerCase().includes(normalized) ||
        page.subtitle.toLowerCase().includes(normalized) ||
        page.keywords.some((kw) => kw.toLowerCase().includes(normalized))
    );

    return { categories, topics, glossary, pages };
  }, [normalized]);

  if (!isOpen) return null;

  const totalMatches =
    results.categories.length +
    results.topics.length +
    results.glossary.length +
    results.pages.length;

  const goTo = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/50 p-4 pt-12 sm:pt-20 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="global-search-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
          <Search className="h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
          <label htmlFor="global-search-input" className="sr-only" id="global-search-title">
            Search Help Compass for problems, contacts, glossary terms, or pages
          </label>
          <input
            ref={inputRef}
            id="global-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search problems, contacts, UMS, RMS, hostel, attendance..."
            className="w-full border-0 bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-lg px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[68vh] overflow-y-auto p-4 space-y-5">
          {totalMatches === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-900">
                No exact match found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-sm text-slate-600">
                Try searching simpler words like &ldquo;timetable&rdquo;, &ldquo;hostel&rdquo;,
                &ldquo;login&rdquo;, or check the general Help Desk guidance.
              </p>
              <button
                type="button"
                onClick={() => goTo('/who-can-help/other-general-fallback')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F294A] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a3d6b]"
              >
                <span>View &ldquo;Can&apos;t find your problem?&rdquo; guidance</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <>
              {results.topics.length > 0 && (
                <div>
                  <h3 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Problems &amp; First Contacts
                  </h3>
                  <ul className="space-y-1.5">
                    {results.topics.slice(0, 6).map((topic) => {
                      const cat = CATEGORIES.find((c) => c.id === topic.categoryId);
                      return (
                        <li key={topic.id}>
                          <button
                            type="button"
                            onClick={() => goTo(`/who-can-help/${topic.id}`)}
                            className="flex w-full items-start justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 text-left transition hover:border-blue-200 hover:bg-blue-50/70"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-slate-900">
                                {topic.title}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-600 line-clamp-1">
                                Contact: {topic.suggestedFirstContact}
                              </p>
                            </div>
                            <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                              {cat?.shortName}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {results.categories.length > 0 && (
                <div>
                  <h3 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Problem Categories
                  </h3>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {results.categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => goTo(`/who-can-help?category=${cat.id}`)}
                        className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left transition hover:border-blue-300 hover:bg-blue-50/60"
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${cat.colorClasses}`}
                        >
                          <CategoryIcon name={cat.iconName} className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {cat.name}
                          </p>
                          <p className="text-xs text-slate-600 truncate">{cat.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.glossary.length > 0 && (
                <div>
                  <h3 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Plain Words Glossary
                  </h3>
                  <ul className="space-y-1.5">
                    {results.glossary.slice(0, 5).map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() =>
                            goTo(`/plain-words?q=${encodeURIComponent(item.term)}`)
                          }
                          className="flex w-full items-start gap-3 rounded-xl border border-transparent px-3 py-2 text-left transition hover:border-blue-200 hover:bg-blue-50/70"
                        >
                          <BookOpen
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900">
                              {item.term}
                            </p>
                            <p className="text-xs text-slate-600 line-clamp-2">
                              {item.meaning}
                            </p>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {results.pages.length > 0 && (
                <div>
                  <h3 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Guidance Screens
                  </h3>
                  <ul className="space-y-1">
                    {results.pages.map((page) => {
                      const Icon =
                        page.route === '/'
                          ? Compass
                          : page.route === '/what-happens-next'
                            ? FileCheck2
                            : page.route === '/my-request'
                              ? ClipboardList
                              : MessageSquareText;
                      return (
                        <li key={page.id}>
                          <button
                            type="button"
                            onClick={() => goTo(page.route)}
                            className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition hover:bg-slate-100"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <Icon
                                className="h-4 w-4 shrink-0 text-[#0F294A]"
                                aria-hidden="true"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-slate-900">
                                  {page.title}
                                </p>
                                <p className="text-xs text-slate-500 truncate">
                                  {page.subtitle}
                                </p>
                              </div>
                            </div>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-slate-400"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-xs text-slate-500">
          <span>Tip: Press &ldquo;/&rdquo; anytime to open search</span>
          <span>Press Esc to close</span>
        </div>
      </div>
    </div>
  );
}
