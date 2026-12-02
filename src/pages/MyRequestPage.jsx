import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Plus,
  Search,
  Calendar,
  Hash,
  Building,
  Pencil,
  Trash2,
  CheckCircle2,
  Clock,
  AlertTriangle,
  CircleDot,
  FileEdit,
  Info,
  X,
  Sparkles,
} from 'lucide-react';
import { REQUEST_CATEGORIES, REQUEST_STATUSES } from '../data/compassData';
import {
  createDemoRequest,
  formatDisplayDate,
  getFollowUpAlert,
  getTodayIsoDate,
  loadRequests,
  saveRequests,
} from '../utils/requestStorage';
import Breadcrumbs from '../components/Breadcrumbs';

const STATUS_STYLES = {
  'Not Submitted': {
    classes: 'border-slate-300 bg-slate-100 text-slate-800',
    icon: FileEdit,
  },
  Submitted: {
    classes: 'border-blue-200 bg-blue-50 text-blue-900',
    icon: CircleDot,
  },
  'Waiting for Response': {
    classes: 'border-indigo-200 bg-indigo-50 text-indigo-900',
    icon: Clock,
  },
  'Follow-up Needed': {
    classes: 'border-amber-300 bg-amber-50 text-amber-900',
    icon: AlertTriangle,
  },
  Resolved: {
    classes: 'border-emerald-300 bg-emerald-50 text-emerald-900',
    icon: CheckCircle2,
  },
};

const EMPTY_FORM = {
  title: '',
  category: REQUEST_CATEGORIES[0],
  dateSubmitted: getTodayIsoDate(),
  referenceNumber: '',
  departmentContacted: '',
  status: 'Not Submitted',
  followUpDate: '',
  notes: '',
};

export default function MyRequestPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [requests, setRequests] = useState(() => loadRequests());
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [confirmationMsg, setConfirmationMsg] = useState('');

  // Persist to LocalStorage whenever requests change
  useEffect(() => {
    saveRequests(requests);
  }, [requests]);

  // Handle deep-link prefill (e.g. from Topic Detail or Fallback card)
  useEffect(() => {
    if (searchParams.get('new') !== '1') return;
    const prefillTitle = searchParams.get('title') || '';
    const prefillCat = searchParams.get('category') || REQUEST_CATEGORIES[0];
    const prefillContact = searchParams.get('contact') || '';

    setEditingId(null);
    setFormData({
      ...EMPTY_FORM,
      title: prefillTitle,
      category: REQUEST_CATEGORIES.includes(prefillCat)
        ? prefillCat
        : REQUEST_CATEGORIES[0],
      dateSubmitted: getTodayIsoDate(),
      departmentContacted: prefillContact,
    });
    setFormError('');
    setIsFormOpen(true);

    // Clean query params so refresh doesn't unexpectedly reopen the modal
    setSearchParams({}, { replace: true });
  }, [searchParams, setSearchParams]);

  // Auto-hide confirmation banner after 4.5s
  useEffect(() => {
    if (!confirmationMsg) return;
    const timer = setTimeout(() => setConfirmationMsg(''), 4500);
    return () => clearTimeout(timer);
  }, [confirmationMsg]);

  const showToast = (msg) => {
    setConfirmationMsg(msg);
  };

  const openNewForm = () => {
    setEditingId(null);
    setFormData({
      ...EMPTY_FORM,
      dateSubmitted: getTodayIsoDate(),
    });
    setFormError('');
    setIsFormOpen(true);
  };

  const openEditForm = (req) => {
    setEditingId(req.id);
    setFormData({
      title: req.title,
      category: req.category,
      dateSubmitted: req.dateSubmitted || getTodayIsoDate(),
      referenceNumber: req.referenceNumber || '',
      departmentContacted: req.departmentContacted || '',
      status: req.status,
      followUpDate: req.followUpDate || '',
      notes: req.notes || '',
    });
    setFormError('');
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setFormError('');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = formData.title.trim();
    if (!trimmedTitle) {
      setFormError('Please enter a short request title so you can recognize it later.');
      return;
    }

    const nowIso = new Date().toISOString();

    if (editingId) {
      setRequests((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                ...formData,
                title: trimmedTitle,
                referenceNumber: formData.referenceNumber.trim(),
                departmentContacted: formData.departmentContacted.trim(),
                notes: formData.notes.trim(),
                updatedAt: nowIso,
              }
            : item
        )
      );
      showToast('Request record updated and saved in this browser.');
    } else {
      const newRecord = {
        id: `req-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        ...formData,
        title: trimmedTitle,
        referenceNumber: formData.referenceNumber.trim(),
        departmentContacted: formData.departmentContacted.trim(),
        notes: formData.notes.trim(),
        isDemo: false,
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      setRequests((prev) => [newRecord, ...prev]);
      showToast('New request saved in this browser.');
    }

    closeForm();
  };

  const handleQuickStatusChange = (id, nextStatus) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: nextStatus, updatedAt: new Date().toISOString() }
          : item
      )
    );
    showToast(`Status updated to "${nextStatus}".`);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setRequests((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    showToast(`Deleted "${deleteTarget.title}".`);
    setDeleteTarget(null);
  };

  const handleLoadDemo = () => {
    const demo = createDemoRequest();
    setRequests((prev) => [demo, ...prev]);
    showToast('Added a sample demonstration request. You can edit or delete it anytime.');
  };

  const filteredRequests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return requests.filter((req) => {
      if (categoryFilter !== 'all' && req.category !== categoryFilter) return false;
      if (statusFilter !== 'all' && req.status !== statusFilter) return false;
      if (!q) return true;
      return (
        req.title.toLowerCase().includes(q) ||
        req.category.toLowerCase().includes(q) ||
        (req.referenceNumber || '').toLowerCase().includes(q) ||
        (req.departmentContacted || '').toLowerCase().includes(q) ||
        (req.notes || '').toLowerCase().includes(q)
      );
    });
  }, [requests, searchQuery, categoryFilter, statusFilter]);

  const summary = useMemo(() => {
    let attentionCount = 0;
    let resolvedCount = 0;
    for (const req of requests) {
      if (req.status === 'Resolved') resolvedCount += 1;
      if (getFollowUpAlert(req.followUpDate, req.status)) attentionCount += 1;
    }
    return {
      total: requests.length,
      attention: attentionCount,
      resolved: resolvedCount,
    };
  }, [requests]);

  return (
    <div className="space-y-6 animate-fade-in">
      <Breadcrumbs items={[{ label: 'My Request' }]} backTo="/" backLabel="Back to Home" />

      {/* Header + Add Button */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xs space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-[#0F294A] sm:text-3xl">
              My Request – Personal Request Tracker
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Keep your own log of reference numbers, offices contacted, and follow-up dates.
            </p>
          </div>

          <button
            type="button"
            onClick={openNewForm}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0F294A] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1a3d6b]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>+ Add New Request</span>
          </button>
        </div>

        {/* Required Browser-Only Notice */}
        <div
          role="note"
          className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50/80 px-4 py-3 text-sm text-[#0F294A]"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
          <p>
            Your request records are saved in this browser only. They are not submitted to or
            synchronized with any university department.
          </p>
        </div>

        {/* Lightweight Summary Pills */}
        {requests.length > 0 && (
          <div className="flex flex-wrap gap-2.5 pt-1 text-xs font-semibold">
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700">
              Total saved: {summary.total}
            </span>
            {summary.attention > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1.5 text-amber-900">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                Follow-up due or overdue: {summary.attention}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              Resolved: {summary.resolved}
            </span>
          </div>
        )}
      </section>

      {/* Confirmation Message */}
      {confirmationMsg && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900 animate-fade-in"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
            <span>{confirmationMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setConfirmationMsg('')}
            aria-label="Dismiss message"
            className="rounded-lg p-1 text-emerald-800 hover:bg-emerald-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Search and Filters */}
      {requests.length > 0 && (
        <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-12">
          <div className="relative sm:col-span-6">
            <label htmlFor="tracker-search" className="sr-only">
              Search saved requests
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="tracker-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, reference number, office, notes..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"
            />
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="tracker-category-filter" className="sr-only">
              Filter by category
            </label>
            <select
              id="tracker-category-filter"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white"
            >
              <option value="all">All Categories</option>
              {REQUEST_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="tracker-status-filter" className="sr-only">
              Filter by status
            </label>
            <select
              id="tracker-status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:bg-white"
            >
              <option value="all">All Statuses</option>
              {REQUEST_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Empty State or Cards List */}
      {requests.length === 0 ? (
        <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 sm:p-10 text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-[#0F294A]">
            <Calendar className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="text-lg font-bold text-slate-900">No personal requests saved yet</h2>
            <p className="text-sm text-slate-600">
              When you contact an office or submit a formal university request, save the details
              here so you never lose your reference number or forget a follow-up date.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={openNewForm}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F294A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1a3d6b]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>+ Add New Request</span>
            </button>
            <button
              type="button"
              onClick={handleLoadDemo}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <Sparkles className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <span>Load Sample Demo Entry</span>
            </button>
          </div>
        </section>
      ) : filteredRequests.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-3">
          <p className="text-base font-semibold text-slate-900">
            No saved requests match your filters
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCategoryFilter('all');
              setStatusFilter('all');
            }}
            className="rounded-xl bg-[#0F294A] px-4 py-2 text-sm font-medium text-white hover:bg-[#1a3d6b]"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredRequests.map((req) => {
            const followUpAlert = getFollowUpAlert(req.followUpDate, req.status);
            const statusStyle = STATUS_STYLES[req.status] || STATUS_STYLES['Not Submitted'];
            const StatusIcon = statusStyle.icon;

            return (
              <article
                key={req.id}
                className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-2xs transition ${
                  followUpAlert?.type === 'overdue'
                    ? 'border-l-4 border-rose-300 border-l-rose-600 bg-rose-50/20'
                    : followUpAlert
                      ? 'border-l-4 border-amber-300 border-l-amber-500 bg-amber-50/20'
                      : 'border-slate-200'
                }`}
              >
                <div className="space-y-3.5">
                  {/* Top Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        {req.category}
                      </span>
                      {req.isDemo && (
                        <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-800">
                          Demo sample
                        </span>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusStyle.classes}`}
                    >
                      <StatusIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{req.status}</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-lg font-semibold text-slate-900 leading-snug">
                    {req.title}
                  </h2>

                  {/* Follow-up Alert Highlight */}
                  {followUpAlert && (
                    <div
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${
                        followUpAlert.type === 'overdue'
                          ? 'border-rose-200 bg-rose-50 text-rose-900'
                          : 'border-amber-200 bg-amber-50 text-amber-900'
                      }`}
                    >
                      <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{followUpAlert.label}</span>
                    </div>
                  )}

                  {/* Metadata Rows */}
                  <dl className="grid grid-cols-1 gap-2 text-xs sm:text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <dt className="font-medium text-slate-700">Date submitted:</dt>
                      <dd>{formatDisplayDate(req.dateSubmitted)}</dd>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      <dt className="font-medium text-slate-700">Next follow-up:</dt>
                      <dd>{req.followUpDate ? formatDisplayDate(req.followUpDate) : 'Not set'}</dd>
                    </div>

                    {req.referenceNumber && (
                      <div className="flex items-center gap-2">
                        <Hash className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                        <dt className="font-medium text-slate-700">Reference no.:</dt>
                        <dd className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">
                          {req.referenceNumber}
                        </dd>
                      </div>
                    )}

                    {req.departmentContacted && (
                      <div className="flex items-start gap-2">
                        <Building
                          className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="inline font-medium text-slate-700">Office contacted: </dt>
                          <dd className="inline">{req.departmentContacted}</dd>
                        </div>
                      </div>
                    )}
                  </dl>

                  {req.notes && (
                    <p className="rounded-xl bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-700 border border-slate-100">
                      {req.notes}
                    </p>
                  )}
                </div>

                {/* Card Actions: Quick Status Update + Edit + Delete */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                  <div className="flex items-center gap-2">
                    <label htmlFor={`status-${req.id}`} className="text-xs font-medium text-slate-600">
                      Status:
                    </label>
                    <select
                      id={`status-${req.id}`}
                      value={req.status}
                      onChange={(e) => handleQuickStatusChange(req.id, e.target.value)}
                      className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-blue-500 focus:bg-white"
                    >
                      {REQUEST_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditForm(req)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(req)}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Add / Edit Request Modal */}
      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="request-form-title"
          onClick={closeForm}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h2 id="request-form-title" className="text-lg font-bold text-[#0F294A]">
                {editingId ? 'Edit Saved Request' : 'Add New Request'}
              </h2>
              <button
                type="button"
                onClick={closeForm}
                aria-label="Close form"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-800"
                >
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="req-title"
                  className="block text-sm font-semibold text-slate-800 mb-1"
                >
                  Request title <span className="text-rose-600">*</span>
                </label>
                <input
                  id="req-title"
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, title: e.target.value }));
                    if (formError) setFormError('');
                  }}
                  placeholder="e.g., Timetable clash on Tuesday morning"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="req-category"
                    className="block text-sm font-semibold text-slate-800 mb-1"
                  >
                    Problem category
                  </label>
                  <select
                    id="req-category"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-500"
                  >
                    {REQUEST_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="req-status"
                    className="block text-sm font-semibold text-slate-800 mb-1"
                  >
                    Current personal status
                  </label>
                  <select
                    id="req-status"
                    value={formData.status}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, status: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-500"
                  >
                    {REQUEST_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="req-date"
                    className="block text-sm font-semibold text-slate-800 mb-1"
                  >
                    Date submitted
                  </label>
                  <input
                    id="req-date"
                    type="date"
                    value={formData.dateSubmitted}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, dateSubmitted: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="req-followup"
                    className="block text-sm font-semibold text-slate-800 mb-1"
                  >
                    Next follow-up date
                  </label>
                  <input
                    id="req-followup"
                    type="date"
                    value={formData.followUpDate}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, followUpDate: e.target.value }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="req-ref"
                    className="block text-sm font-semibold text-slate-800 mb-1"
                  >
                    Reference number <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="req-ref"
                    type="text"
                    value={formData.referenceNumber}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, referenceNumber: e.target.value }))
                    }
                    placeholder="e.g., REQ-2026-104"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="req-dept"
                    className="block text-sm font-semibold text-slate-800 mb-1"
                  >
                    Department or office contacted{' '}
                    <span className="font-normal text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="req-dept"
                    type="text"
                    value={formData.departmentContacted}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        departmentContacted: e.target.value,
                      }))
                    }
                    placeholder="e.g., Hostel office / Academic coordinator"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="req-notes"
                  className="block text-sm font-semibold text-slate-800 mb-1"
                >
                  Additional notes <span className="font-normal text-slate-500">(optional)</span>
                </label>
                <textarea
                  id="req-notes"
                  rows={3}
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  placeholder="Write down whom you spoke to, what they advised, or documents to bring next time..."
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#0F294A] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1a3d6b]"
                >
                  {editingId ? 'Save Changes' : 'Save Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-confirm-title"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-4 animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="delete-confirm-title" className="text-lg font-bold text-slate-900">
              Delete this request record?
            </h2>
            <p className="text-sm text-slate-600">
              Are you sure you want to remove{' '}
              <strong className="text-slate-900">&ldquo;{deleteTarget.title}&rdquo;</strong> from
              this browser? This cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Keep Record
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Delete Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
