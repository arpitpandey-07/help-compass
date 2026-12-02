import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ClipboardList,
  Compass,
  Search,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  BookOpenText,
} from 'lucide-react';
import {
  CATEGORIES,
  DIRECTORY_TOPICS,
  GLOSSARY_TERMS,
  PROJECT_META,
} from '../data/compassData';
import CategoryIcon from '../components/CategoryIcon';
import FallbackSupportCard from '../components/FallbackSupportCard';

const HOW_IT_WORKS = [
  {
    step: 'Step 1',
    title: 'Choose your problem',
    description:
      'Pick a category or search your issue in plain words—no college jargon needed.',
  },
  {
    step: 'Step 2',
    title: 'Find the right place to ask',
    description:
      'See the suggested first contact, what to explain, and what details to keep ready.',
  },
  {
    step: 'Step 3',
    title: 'Understand what happens next',
    description:
      'Follow the request steps and save your own reference numbers and follow-up dates.',
  },
];

export default function HomePage() {
  const [quickQuery, setQuickQuery] = useState('');
  const navigate = useNavigate();

  const quickMatches = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return [];
    const topicHits = DIRECTORY_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.shortSummary.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    )
      .slice(0, 4)
      .map((t) => ({
        id: t.id,
        label: t.title,
        meta: 'Problem guide',
        to: `/who-can-help/${t.id}`,
      }));

    const glossaryHits = GLOSSARY_TERMS.filter(
      (g) => g.term.toLowerCase().includes(q) || g.meaning.toLowerCase().includes(q)
    )
      .slice(0, 2)
      .map((g) => ({
        id: `glossary-${g.id}`,
        label: g.term,
        meta: 'Plain Words glossary',
        to: `/plain-words?q=${encodeURIComponent(g.term)}`,
      }));

    return [...topicHits, ...glossaryHits];
  }, [quickQuery]);

  const handleQuickSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = quickQuery.trim();
    if (trimmed) {
      navigate(`/who-can-help?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/who-can-help');
    }
  };

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Hero Section */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
          <div className="space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0F294A]">
              <Sparkles className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              <span>First 15 Days Student Guide • {PROJECT_META.course}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl font-bold tracking-tight text-[#0F294A] sm:text-4xl">
                New to LPU? Not sure who to ask?
              </h1>
              <p className="text-base text-slate-600 sm:text-lg max-w-2xl leading-relaxed">
                Find the right person, understand the next step, and feel more confident during
                your first 15 days.
              </p>
            </div>

            {/* Quick Search Bar */}
            <div className="relative max-w-xl">
              <form onSubmit={handleQuickSearchSubmit} className="flex gap-2">
                <label htmlFor="home-quick-search" className="sr-only">
                  Search your problem or college term
                </label>
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="home-quick-search"
                    type="search"
                    value={quickQuery}
                    onChange={(e) => setQuickQuery(e.target.value)}
                    placeholder="Try: timetable, hostel, UMS, attendance..."
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F294A] transition hover:bg-slate-100"
                >
                  Search
                </button>
              </form>

              {quickMatches.length > 0 && (
                <ul
                  aria-label="Quick search suggestions"
                  className="mt-2 divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md"
                >
                  {quickMatches.map((match) => (
                    <li key={match.id}>
                      <Link
                        to={match.to}
                        className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm hover:bg-blue-50"
                      >
                        <span className="font-medium text-slate-900">{match.label}</span>
                        <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                          {match.meta}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Link
                to="/who-can-help"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F294A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1a3d6b]"
              >
                <Compass className="h-4 w-4 text-blue-300" aria-hidden="true" />
                <span>Find Who Can Help</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/my-request"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50/70 px-5 py-3 text-sm font-semibold text-[#0F294A] transition hover:bg-blue-100"
              >
                <ClipboardList className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <span>Track My Request</span>
              </Link>
            </div>
          </div>

          {/* Friendly Student Guidance Illustration */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-slate-50 p-5 sm:p-6">
              <svg
                viewBox="0 0 360 230"
                className="w-full h-auto"
                role="img"
                aria-label="Illustration showing a first-year student using Help Compass to move from confusion to clear next steps"
              >
                {/* Soft backdrop circles */}
                <circle cx="84" cy="115" r="68" fill="#DBEAFE" opacity="0.55" />
                <circle cx="274" cy="112" r="58" fill="#DCFCE7" opacity="0.55" />

                {/* Dotted guidance path */}
                <path
                  d="M90 132 C 145 78, 210 158, 268 102"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />

                {/* Left card: Student question */}
                <rect
                  x="22"
                  y="62"
                  width="124"
                  height="78"
                  rx="14"
                  fill="#FFFFFF"
                  stroke="#BFDBFE"
                  strokeWidth="2"
                />
                <circle cx="48" cy="90" r="14" fill="#0F294A" />
                <text
                  x="48"
                  y="95"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="14"
                  fontWeight="700"
                >
                  ?
                </text>
                <rect x="70" y="80" width="62" height="8" rx="4" fill="#1E3A5F" />
                <rect x="70" y="95" width="48" height="6" rx="3" fill="#94A3B8" />
                <text x="34" y="124" fill="#475569" fontSize="11" fontWeight="600">
                  Who do I ask?
                </text>

                {/* Center Compass badge */}
                <circle
                  cx="180"
                  cy="115"
                  r="28"
                  fill="#0F294A"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                />
                <polygon points="180,96 187,115 180,111 173,115" fill="#60A5FA" />
                <polygon points="180,134 173,115 180,119 187,115" fill="#FFFFFF" />
                <circle cx="180" cy="115" r="3" fill="#0F294A" />

                {/* Right card: Clear action */}
                <rect
                  x="216"
                  y="74"
                  width="122"
                  height="84"
                  rx="14"
                  fill="#FFFFFF"
                  stroke="#86EFAC"
                  strokeWidth="2"
                />
                <circle cx="242" cy="103" r="13" fill="#15803D" />
                <path
                  d="M236 103 L240 107 L248 99"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect x="262" y="94" width="62" height="8" rx="4" fill="#0F294A" />
                <rect x="262" y="109" width="46" height="6" rx="3" fill="#94A3B8" />
                <rect x="228" y="129" width="96" height="16" rx="8" fill="#DCFCE7" />
                <text
                  x="276"
                  y="140"
                  textAnchor="middle"
                  fill="#15803D"
                  fontSize="10"
                  fontWeight="700"
                >
                  Clear Next Step
                </text>

                {/* Bottom label */}
                <text
                  x="180"
                  y="206"
                  textAnchor="middle"
                  fill="#475569"
                  fontSize="11.5"
                  fontWeight="600"
                >
                  Pocket Card + Mobile Guide + Personal Tracker
                </text>
              </svg>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-blue-100 pt-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  No login required
                </span>
                <Link
                  to="/plain-words"
                  className="inline-flex items-center gap-1 font-semibold text-[#0F294A] hover:underline"
                >
                  <BookOpenText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Confused by RMS / UMS?</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prototype Notice */}
      <div
        role="note"
        className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3.5 text-sm text-amber-950"
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
        <p>{PROJECT_META.prototypeNotice}</p>
      </div>

      {/* How Help Compass Works */}
      <section aria-labelledby="how-it-works-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="how-it-works-heading" className="text-xl font-bold text-[#0F294A] sm:text-2xl">
              How Help Compass Works
            </h2>
            <p className="text-sm text-slate-600">
              Three simple steps when something feels confusing in your first 15 days.
            </p>
          </div>
          <Link
            to="/what-happens-next"
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-900"
          >
            <span>See full request process</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:border-blue-200"
            >
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                {item.step}
              </span>
              <h3 className="mt-3 text-base font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What Do You Need Help With? */}
      <section aria-labelledby="categories-heading" className="space-y-4">
        <div>
          <h2 id="categories-heading" className="text-xl font-bold text-[#0F294A] sm:text-2xl">
            What do you need help with?
          </h2>
          <p className="text-sm text-slate-600">
            Select a category to see who to approach first and what details to keep ready.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/who-can-help?category=${category.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${category.colorClasses}`}
                  >
                    <CategoryIcon name={category.iconName} className="h-5 w-5" />
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#0F294A]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900 group-hover:text-[#0F294A]">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </div>

              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                <span>View guidance</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Fallback Support */}
      <FallbackSupportCard compact />
    </div>
  );
}
