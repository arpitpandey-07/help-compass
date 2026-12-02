import { AlertCircle } from 'lucide-react';
import { PROJECT_META } from '../data/compassData';

export default function VerificationBadge({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-900 ${className}`}
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
      <span>{PROJECT_META.verificationBadgeLabel}</span>
    </span>
  );
}
