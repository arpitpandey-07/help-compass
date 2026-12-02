import { Link } from 'react-router-dom';
import { LifeBuoy, ArrowRight, ClipboardPlus, CheckCircle2 } from 'lucide-react';
import { FALLBACK_SUPPORT } from '../data/compassData';
import VerificationBadge from './VerificationBadge';

export default function FallbackSupportCard({ compact = false }) {
  return (
    <section
      aria-labelledby="fallback-support-heading"
      className="rounded-2xl border border-slate-200 bg-slate-100/90 p-5 sm:p-6 shadow-xs"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F294A] text-white">
            <LifeBuoy className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="fallback-support-heading"
                className="text-lg font-semibold text-slate-900"
              >
                {FALLBACK_SUPPORT.heading}
              </h2>
              {FALLBACK_SUPPORT.needsVerification && <VerificationBadge />}
            </div>
            <p className="text-sm text-slate-700 leading-relaxed max-w-2xl">
              {FALLBACK_SUPPORT.description}
            </p>
            <div className="rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm text-slate-800">
              <span className="font-semibold text-[#0F294A]">Suggested contact: </span>
              <span>{FALLBACK_SUPPORT.contactPlaceholder}</span>
            </div>

            {!compact && (
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                {FALLBACK_SUPPORT.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:items-end gap-2 shrink-0 pt-1">
          <Link
            to="/my-request?new=1&category=Other%20Problems"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F294A] px-4 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-[#1a3d6b]"
          >
            <ClipboardPlus className="h-4 w-4" aria-hidden="true" />
            <span>Save Note in My Request</span>
          </Link>
          <Link
            to="/what-happens-next"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <span>See What Happens Next</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
