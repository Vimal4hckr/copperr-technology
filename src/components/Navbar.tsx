import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import type { User } from 'firebase/auth';
import { COURSE_CATEGORIES } from '../data/courses';
import { ARCHITECTURAL_EASE, ScrollProgressLine } from './MotionPrimitives';
import type { CourseCategory } from '../types/copperr';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, category?: CourseCategory) => void;
  onOpenCallback: () => void;
  user: User | null;
}

export function Navbar({
  currentPath,
  onNavigate,
  onOpenCallback,
  user,
}: NavbarProps) {
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setCoursesOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCoursesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isCourseActive = currentPath.startsWith('/courses');

  const go = (path: string, category?: CourseCategory) => {
    setCoursesOpen(false);
    setMobileOpen(false);
    onNavigate(path, category);
  };

  const navItems = [
    { label: 'About Us', path: '/about', active: currentPath === '/about' },
    { label: 'Services', path: '/services', active: currentPath === '/services' },
  ];

  const trailingItems = [
    { label: 'Corporate', path: '/corporate', active: currentPath === '/corporate' },
    { label: 'Contact', path: '/contact', active: currentPath === '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      <ScrollProgressLine className="absolute bottom-0 left-0 right-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            go('/');
          }}
          className="group flex items-center gap-2.5 text-lg font-display font-bold tracking-tight text-[#0B0F17] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B85A26] rounded"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 transition-transform duration-200 group-hover:scale-105"
          >
            <rect x="2" y="2" width="20" height="20" rx="4" fill="#0B0F17" />
            <path
              d="M15.5 8.5C14.5 7.55 13.2 7 11.75 7C8.85 7 6.5 9.24 6.5 12C6.5 14.76 8.85 17 11.75 17C13.2 17 14.5 16.45 15.5 15.5"
              stroke="#D97736"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="16.5" cy="12" r="1.5" fill="#F8FAFC" />
          </svg>
          <span>Copperr Technology</span>
        </a>

        {/* Zone 2: Clean Single-Line Primary Navigation with Animated Active Indicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {navItems.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                go(item.path);
              }}
              className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B85A26] rounded ${
                item.active
                  ? 'text-[#0F172A]'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <span>{item.label}</span>
              {item.active && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                  className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#B85A26]"
                />
              )}
            </a>
          ))}

          {/* Courses Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={coursesOpen}
              aria-haspopup="menu"
              onClick={() => setCoursesOpen((prev) => !prev)}
              className={`relative py-2 flex items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B85A26] rounded ${
                isCourseActive
                  ? 'text-[#0F172A]'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <span>Courses</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  coursesOpen ? 'rotate-180 text-[#B85A26]' : ''
                }`}
              />
              {isCourseActive && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                  className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#B85A26]"
                />
              )}
            </button>

            <AnimatePresence>
              {coursesOpen && (
                <motion.div
                  role="menu"
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: ARCHITECTURAL_EASE }}
                  className="absolute left-0 mt-2.5 w-72 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => go('/courses')}
                    className="group w-full text-left px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50 flex items-center justify-between border-b border-slate-100 cursor-pointer"
                  >
                    <span>All Courses</span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-[#B85A26]">
                      <span>14 Tracks</span>
                      <ArrowRight className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </button>
                  <div className="py-1">
                    {COURSE_CATEGORIES.map((category) => (
                      <button
                        key={category}
                        type="button"
                        role="menuitem"
                        onClick={() => go('/courses', category)}
                        className="group w-full text-left px-4 py-2 text-sm text-slate-600 hover:text-[#0F172A] hover:bg-slate-50 transition-colors flex items-center justify-between cursor-pointer"
                      >
                        <span>{category}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#B85A26] opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {trailingItems.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                go(item.path);
              }}
              className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B85A26] rounded ${
                item.active
                  ? 'text-[#0F172A]'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              <span>{item.label}</span>
              {item.active && (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
                  className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#B85A26]"
                />
              )}
            </a>
          ))}
        </nav>

        {/* Zone 3: Login Link & Primary CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <a
            href="/login"
            onClick={(e) => {
              e.preventDefault();
              go('/login');
            }}
            className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              currentPath === '/login'
                ? 'text-[#B85A26]'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            {user ? user.displayName?.split(' ')[0] || 'Portal' : 'Login'}
          </a>
          <button
            type="button"
            onClick={onOpenCallback}
            className="group inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] active:translate-y-[0.5px] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B85A26]"
          >
            <span>Request Callback</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2.5 -mr-2 text-slate-700 hover:text-[#0F172A] active:scale-95 rounded-lg min-h-[44px] min-w-[44px] flex items-center justify-center transition-transform"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Animated Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
            className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1 max-h-[82vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => go('/')}
              className="w-full text-left px-3 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg min-h-[44px]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => go('/about')}
              className="w-full text-left px-3 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg min-h-[44px]"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => go('/services')}
              className="w-full text-left px-3 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg min-h-[44px]"
            >
              Services
            </button>
            <div className="pt-1 pb-2 border-y border-slate-100">
              <button
                type="button"
                onClick={() => go('/courses')}
                className="w-full text-left px-3 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50 rounded-lg min-h-[44px]"
              >
                All Courses
              </button>
              <div className="pl-3 space-y-0.5">
                {COURSE_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => go('/courses', category)}
                    className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:text-[#0F172A] hover:bg-slate-50 rounded-lg min-h-[40px]"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => go('/corporate')}
              className="w-full text-left px-3 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg min-h-[44px]"
            >
              Corporate Training
            </button>
            <button
              type="button"
              onClick={() => go('/contact')}
              className="w-full text-left px-3 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg min-h-[44px]"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => go('/login')}
              className="w-full text-left px-3 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 rounded-lg min-h-[44px]"
            >
              {user ? 'My Portal' : 'Login'}
            </button>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCallback();
                }}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] active:scale-[0.99] rounded-lg min-h-[44px] transition-all"
              >
                Request Callback
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
