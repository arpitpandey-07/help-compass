import { Link, useParams } from 'react-router-dom';
import {
  UserCheck,
  MessageSquare,
  CheckSquare,
  ArrowRightCircle,
  ClipboardPlus,
  GitBranch,
  MapPin,
} from 'lucide-react';
import { CATEGORIES, DIRECTORY_TOPICS } from '../data/compassData';
import Breadcrumbs from '../components/Breadcrumbs';
import CategoryIcon from '../components/CategoryIcon';
import VerificationBadge from '../components/VerificationBadge';
import FallbackSupportCard from '../components/FallbackSupportCard';

export default function TopicDetailPage() {
  const { topicId } = useParams();
  const topic = DIRECTORY_TOPICS.find((item) => item.id === topicId);

  if (!topic) {
    return (
      <div className="space-y-6 animate-fade-in">
        <Breadcrumbs
          items={[
            { label: 'Who Can Help', to: '/who-can-help' },
            { label: 'Topic Not Found' },
          ]}
          backTo="/who-can-help"
          backLabel="Back to Directory"
        />
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
          <h1 className="text-xl font-bold text-[#0F294A]">Guidance topic not found</h1>
          <p className="text-sm text-slate-600">
            This topic link may have changed. Return to the directory to choose a problem.
          </p>
          <Link
            to="/who-can-help"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F294A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1a3d6b]"
          >
            Browse Who Can Help
          </Link>
        </div>
        <FallbackSupportCard />
      </div>
    );
  }

  const category = CATEGORIES.find((c) => c.id === topic.categoryId);
  const myRequestPrefillUrl = `/my-request?new=1&title=${encodeURIComponent(
    topic.title
  )}&category=${encodeURIComponent(category?.name || 'Other Problems')}&contact=${encodeURIComponent(
    topic.suggestedFirstContact
  )}`;

  return (
    <div className="space-y-6 animate-fade-in">
      <Breadcrumbs
        items={[
          { label: 'Who Can Help', to: `/who-can-help?category=${topic.categoryId}` },
          { label: topic.title },
        ]}
        backTo={`/who-can-help?category=${topic.categoryId}`}
        backLabel="Back to Directory"
      />

      <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xs space-y-6">
        {/* Title & Badges */}
        <div className="space-y-3 border-b border-slate-100 pb-5">
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${category.colorClasses}`}
              >
                <CategoryIcon name={category.iconName} className="h-3.5 w-3.5" />
                <span>{category.name}</span>
              </span>
            )}
            {topic.needsVerification && <VerificationBadge />}
          </div>

          <h1 className="text-2xl font-bold text-[#0F294A] sm:text-3xl">{topic.title}</h1>
          <p className="text-sm sm:text-base text-slate-600">{topic.shortSummary}</p>
        </div>

        {/* Suggested First Point of Contact */}
        <section
          aria-labelledby="first-contact-heading"
          className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="first-contact-heading"
              className="inline-flex items-center gap-2 text-base font-bold text-[#0F294A]"
            >
              <UserCheck className="h-5 w-5 text-blue-700" aria-hidden="true" />
              <span>Suggested First Point of Contact</span>
            </h2>
            {topic.needsVerification && <VerificationBadge />}
          </div>

          <p className="text-base font-semibold text-slate-900">
            {topic.suggestedFirstContact}
          </p>

          <div className="flex items-start gap-2 text-sm text-slate-700">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            <span>
              <strong className="font-medium">Office placeholder:</strong>{' '}
              {topic.officePlaceholder}
            </span>
          </div>
        </section>

        {/* What to Explain & What to Keep Ready */}
        <div className="grid gap-5 md:grid-cols-2">
          <section
            aria-labelledby="what-to-explain-heading"
            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3"
          >
            <h2
              id="what-to-explain-heading"
              className="inline-flex items-center gap-2 text-base font-bold text-slate-900"
            >
              <MessageSquare className="h-5 w-5 text-[#0F294A]" aria-hidden="true" />
              <span>What You Should Explain</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {topic.whatToExplain.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="keep-ready-heading"
            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3"
          >
            <h2
              id="keep-ready-heading"
              className="inline-flex items-center gap-2 text-base font-bold text-slate-900"
            >
              <CheckSquare className="h-5 w-5 text-emerald-700" aria-hidden="true" />
              <span>What Information to Keep Ready</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {topic.whatToKeepReady.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Suggested Next Step */}
        <section
          aria-labelledby="next-step-heading"
          className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 space-y-2"
        >
          <h2
            id="next-step-heading"
            className="inline-flex items-center gap-2 text-base font-bold text-emerald-950"
          >
            <ArrowRightCircle className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            <span>Suggested Next Step</span>
          </h2>
          <p className="text-sm sm:text-base text-emerald-950/90 leading-relaxed">
            {topic.suggestedNextStep}
          </p>
        </section>

        {/* Actions */}
        <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-3">
            <Link
              to={myRequestPrefillUrl}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F294A] px-4 py-2.5 text-sm font-semibold text-white shadow-2xs transition hover:bg-[#1a3d6b]"
            >
              <ClipboardPlus className="h-4 w-4" aria-hidden="true" />
              <span>Add to My Request Tracker</span>
            </Link>
            <Link
              to="/what-happens-next"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              <span>See What Happens Next</span>
            </Link>
          </div>
        </div>
      </article>

      <FallbackSupportCard />
    </div>
  );
}
