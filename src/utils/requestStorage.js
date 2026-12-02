const STORAGE_KEY = 'help_compass_requests_v1';

/**
 * Return today's local date as YYYY-MM-DD for date input defaults and comparisons.
 */
export function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Return a local date shifted by offsetDays as YYYY-MM-DD.
 */
export function getOffsetIsoDate(offsetDays) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Parse a YYYY-MM-DD string into a local midnight Date object.
 */
function parseLocalIsoDate(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return null;
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

/**
 * Format YYYY-MM-DD into a friendly readable date like "02 Dec 2026".
 */
export function formatDisplayDate(isoDate) {
  const parsed = parseLocalIsoDate(isoDate);
  if (!parsed) return 'Not set';
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Determine whether a follow-up date is overdue, due today, or approaching (within 2 days).
 * Resolved requests are never marked overdue or approaching.
 */
export function getFollowUpAlert(followUpDate, status) {
  if (!followUpDate || status === 'Resolved') {
    return null;
  }

  const target = parseLocalIsoDate(followUpDate);
  const today = parseLocalIsoDate(getTodayIsoDate());
  if (!target || !today) return null;

  const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    const overdueDays = Math.abs(diffDays);
    return {
      type: 'overdue',
      label: overdueDays === 1 ? 'Follow-up overdue (1 day)' : `Follow-up overdue (${overdueDays} days)`,
      diffDays,
    };
  }

  if (diffDays === 0) {
    return {
      type: 'today',
      label: 'Follow-up due today',
      diffDays: 0,
    };
  }

  if (diffDays <= 2) {
    return {
      type: 'approaching',
      label: diffDays === 1 ? 'Follow-up due tomorrow' : `Follow-up in ${diffDays} days`,
      diffDays,
    };
  }

  return null;
}

/**
 * Load saved personal request records from LocalStorage.
 */
export function loadRequests() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Persist personal request records to LocalStorage.
 */
export function saveRequests(requests) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
    return true;
  } catch {
    return false;
  }
}

/**
 * Create a clearly marked sample demonstration request for project demos / viva.
 */
export function createDemoRequest() {
  return {
    id: `demo-${Date.now()}`,
    title: 'Sample Demo: Hostel room fan maintenance check',
    category: 'Hostel and Accommodation',
    dateSubmitted: getOffsetIsoDate(-3),
    referenceNumber: 'DEMO-REF-001 (Sample)',
    departmentContacted: 'Relevant hostel office – verify contact details',
    status: 'Follow-up Needed',
    followUpDate: getTodayIsoDate(),
    notes:
      'Demonstration record only. Replace or delete this sample after testing My Request.',
    isDemo: true,
    updatedAt: new Date().toISOString(),
  };
}
