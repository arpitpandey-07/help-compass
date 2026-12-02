import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items = [], backTo, backLabel = 'Back' }) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (backTo) {
      navigate(backTo);
      return;
    }
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-slate-600">
        <Link
          to="/"
          className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 hover:bg-slate-200/70 hover:text-slate-900 transition"
        >
          <Home className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Home</span>
        </Link>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="rounded-md px-1.5 py-1 hover:bg-slate-200/70 hover:text-slate-900 transition"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-medium text-[#0F294A]" aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </span>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={handleBack}
        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-2xs transition hover:bg-slate-100 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{backLabel}</span>
      </button>
    </div>
  );
}
