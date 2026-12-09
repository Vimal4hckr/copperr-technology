import { COMPANY_INFO, COURSE_CATEGORIES } from '../data/courses';
import type { CourseCategory } from '../types/copperr';
import { ScrollReveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

interface FooterProps {
  onNavigate: (path: string, category?: CourseCategory) => void;
  onOpenCallback: () => void;
}

export function Footer({ onNavigate, onOpenCallback }: FooterProps) {
  return (
    <footer className="bg-[#0B0F17] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <StaggerItem index={0} baseDelay={0.04} stepDelay={0.12} distance={48} className="space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2.5 text-lg font-display font-bold text-white"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="4" fill="#1A2333" />
                <path
                  d="M15.5 8.5C14.5 7.55 13.2 7 11.75 7C8.85 7 6.5 9.24 6.5 12C6.5 14.76 8.85 17 11.75 17C13.2 17 14.5 16.45 15.5 15.5"
                  stroke="#D97736"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="16.5" cy="12" r="1.5" fill="#F8FAFC" />
              </svg>
              <span>{COMPANY_INFO.name}</span>
            </a>
            <p className="text-xs font-mono tracking-wider text-[#D97736]">
              {COMPANY_INFO.tagline}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              {COMPANY_INFO.positioning}
            </p>
          </StaggerItem>

          <StaggerItem index={1} baseDelay={0.04} stepDelay={0.12} distance={48}>
            <h3 className="text-sm font-display font-semibold text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'All Courses', path: '/courses' },
                { label: 'Corporate Training', path: '/corporate' },
                { label: 'Clients & Partners', path: '/#clients-partners' },
                { label: 'Contact', path: '/contact' },
                { label: 'Login', path: '/login' },
              ].map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="inline-block text-slate-400 hover:text-white hover:translate-x-0.5 transition-all duration-150"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem index={2} baseDelay={0.04} stepDelay={0.12} distance={48}>
            <h3 className="text-sm font-display font-semibold text-white mb-4">
              Training Tracks
            </h3>
            <ul className="space-y-2.5 text-sm">
              {COURSE_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onNavigate('/courses', category)}
                    className="text-left text-slate-400 hover:text-white hover:translate-x-0.5 transition-all duration-150 cursor-pointer"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem index={3} baseDelay={0.04} stepDelay={0.12} distance={48} className="space-y-4">
            <h3 className="text-sm font-display font-semibold text-white">
              Official Contact
            </h3>
            <div className="space-y-2 text-sm text-slate-400">
              <p>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p>
                <a
                  href={COMPANY_INFO.website}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.displayWebsite}
                </a>
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCallback}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] rounded-lg transition-colors cursor-pointer"
            >
              Request Callback
            </button>
          </StaggerItem>
        </StaggerGroup>

        <ScrollReveal delay={0.34} distance={36} duration={0.75}>
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
            </p>
            <p>
              Practical IT & Non-IT Training · Campus & Corporate Skills Development
            </p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
