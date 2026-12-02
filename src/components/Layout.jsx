import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  Compass,
  Home,
  Users,
  GitBranch,
  ClipboardList,
  BookOpenText,
  Search,
  Menu,
  X,
} from 'lucide-react';
import { PROJECT_META } from '../data/compassData';
import GlobalSearchModal from './GlobalSearchModal';

const NAV_ITEMS = [
  { to: '/', label: 'Home', mobileLabel: 'Home', icon: Home, end: true },
  {
    to: '/who-can-help',
    label: 'Who Can Help',
    mobileLabel: 'Contacts',
    icon: Users,
  },
  {
    to: '/what-happens-next',
    label: 'What Happens Next',
    mobileLabel: 'Process',
    icon: GitBranch,
  },
  {
    to: '/my-request',
    label: 'My Request',
    mobileLabel: 'Requests',
    icon: ClipboardList,
  },
  {
    to: '/plain-words',
    label: 'Plain Words',
    mobileLabel: 'Glossary',
    icon: BookOpenText,
  },
];

export default function Layout({ children }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change and scroll to top smoothly
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname, location.search]);

  // Global "/" shortcut to open search when not typing in an input
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      event.preventDefault();
      setSearchOpen(true);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0F294A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      {/* Top Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-xl py-1 pr-2 transition hover:opacity-90"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F294A] text-white shadow-xs">
              <Compass className="h-5 w-5 text-blue-300" aria-hidden="true" />
            </span>
            <div>
              <span className="block text-base font-bold leading-tight text-[#0F294A]">
                {PROJECT_META.name}
              </span>
              <span className="block text-xs font-medium text-slate-500">
                {PROJECT_META.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#0F294A] text-white shadow-xs'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Search & Mobile Menu Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Help Compass"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/70 hover:text-[#0F294A]"
            >
              <Search className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden xl:inline-block rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[11px] font-semibold text-slate-500">
                /
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Tablet/Mobile Hamburger Dropdown */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation menu"
            className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden animate-fade-in"
          >
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#0F294A] text-white'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Main Page Content */}
      <main id="main-content" className="flex-1 mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white pb-20 lg:pb-8">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1 text-sm text-slate-600">
              <p className="font-semibold text-[#0F294A]">{PROJECT_META.footerLines[0]}</p>
              <p>{PROJECT_META.footerLines[1]}</p>
              <p className="text-xs text-slate-500">{PROJECT_META.footerLines[2]}</p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-medium text-slate-700 hover:border-blue-300 hover:text-[#0F294A]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Navigation Bar (great for QR pocket-card mobile use) */}
      <nav
        aria-label="Bottom quick navigation"
        className="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-sm md:hidden"
      >
        <div className="grid grid-cols-5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium transition ${
                    isActive
                      ? 'text-[#0F294A] bg-blue-50/80 border-t-2 border-[#0F294A]'
                      : 'text-slate-600 hover:text-slate-900 border-t-2 border-transparent'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate max-w-full px-1">{item.mobileLabel}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Global Search Modal */}
      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
