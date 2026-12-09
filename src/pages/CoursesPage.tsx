import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Search,
} from 'lucide-react';
import {
  CRITICALLY_DAMPED_SPRING,
  InnerPageHero,
  POWER3_OUT,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { COURSE_CATEGORIES } from '../data/courses';
import type { Course, CourseCategory } from '../types/copperr';

interface CoursesPageProps {
  courses: Course[];
  selectedCategory: 'All' | CourseCategory;
  onSelectCategory: (cat: 'All' | CourseCategory) => void;
  activeCourseSlug: string | null;
  onNavigate: (path: string) => void;
  onOpenCallback: (courseTitle?: string) => void;
  savedSlugs: string[];
  onToggleSaveCourse: (slug: string) => void;
  isSignedIn: boolean;
}

export function CoursesPage({
  courses,
  selectedCategory,
  onSelectCategory,
  activeCourseSlug,
  onNavigate,
  onOpenCallback,
  savedSlugs,
  onToggleSaveCourse,
  isSignedIn,
}: CoursesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const reduced = useReducedMotion();

  const activeCourse = useMemo(
    () =>
      activeCourseSlug
        ? courses.find((c) => c.slug === activeCourseSlug) || null
        : null,
    [courses, activeCourseSlug]
  );

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const catMatch =
        selectedCategory === 'All' || course.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return catMatch;
      const textMatch =
        course.title.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.topics.some((t) => t.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [courses, selectedCategory, searchQuery]);

  if (activeCourse) {
    const isSaved = savedSlugs.includes(activeCourse.slug);
    return (
      <div className="bg-[#FAFAFA] min-h-[75vh]">
        <InnerPageHero
          kicker={activeCourse.category}
          title={activeCourse.title}
          description={activeCourse.shortDescription}
          breadcrumb={
            <button
              type="button"
              onClick={() => onNavigate('/courses')}
              className="group inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-0.5" />
              <span>Back to All Courses</span>
            </button>
          }
          actions={
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleSaveCourse(activeCourse.slug)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-white text-[#0B0F17] border-white'
                    : 'bg-transparent text-white border-white/25 hover:border-white'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>
                  {isSaved
                    ? 'Saved in Portal'
                    : isSignedIn
                    ? 'Save Course'
                    : 'Sign in to Save'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onOpenCallback(activeCourse.title)}
                className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] rounded-lg transition-colors cursor-pointer"
              >
                <span>Enquire About This Programme</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </button>
            </div>
          }
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-8">
              <ScrollReveal delay={0} distance={52} duration={0.82}>
                <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                  <h2 className="text-xl font-display font-bold text-[#0F172A] mb-5">
                    Topics Covered
                  </h2>
                  <StaggerGroup className="space-y-3">
                    {activeCourse.topics.map((topic, idx) => (
                      <StaggerItem
                        key={topic}
                        index={idx}
                        baseDelay={0.04}
                        stepDelay={0.08}
                        distance={28}
                      >
                        <div className="flex items-start gap-3 text-sm sm:text-base text-slate-700 pb-3 border-b border-slate-100 last:border-b-0 last:pb-0">
                          <span className="font-mono text-xs font-semibold text-[#B85A26] mt-1 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{topic}</span>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerGroup>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.1} distance={52} duration={0.82}>
                <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                  <h2 className="text-xl font-display font-bold text-[#0F172A] mb-5">
                    Practical Activities & Labs
                  </h2>
                  <ul className="space-y-3">
                    {activeCourse.practicalActivities.map((act) => (
                      <li
                        key={act}
                        className="flex items-start gap-3 text-sm sm:text-base text-slate-700"
                      >
                        <Check className="w-4 h-4 text-[#B85A26] shrink-0 mt-1" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <ScrollReveal delay={0.1} distance={52} duration={0.82}>
                <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
                  <h2 className="text-xl font-display font-bold text-[#0F172A] mb-4">
                    Learning Outcomes
                  </h2>
                  <ul className="space-y-3 text-sm text-slate-700">
                    {activeCourse.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#B85A26] shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              {activeCourse.projectSummary && (
                <ScrollReveal delay={0.18} distance={52} duration={0.82}>
                  <div className="bg-[#0B0F17] text-white rounded-xl p-6 sm:p-8">
                    <p className="text-xs font-mono text-[#D97736] mb-2">
                      Applied Project Focus
                    </p>
                    <h3 className="text-lg font-display font-bold mb-2">
                      Practical Project Output
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {activeCourse.projectSummary}
                    </p>
                  </div>
                </ScrollReveal>
              )}

              <ScrollReveal delay={0.26} distance={52} duration={0.82}>
                <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-3">
                  <h3 className="text-base font-display font-bold text-[#0F172A]">
                    Schedule & Institutional Customisation
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Programme pacing, cohort hours, and assessment formats are planned around your institution or team schedule. Request a callback for a tailored syllabus briefing.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenCallback(activeCourse.title)}
                    className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] rounded-lg transition-colors cursor-pointer"
                  >
                    Request Programme Details
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <InnerPageHero
        kicker="Technology Training Catalog"
        title="All Copperr Technology Programmes"
        description="Structured technical courses spanning foundational programming, applied artificial intelligence, data engineering, full stack software development, cloud DevOps, and automated testing."
      />

      <section className="bg-[#FAFAFA] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal delay={0} distance={42} duration={0.75}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search courses or topics..."
                  aria-label="Search courses"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B85A26]/25 focus:border-[#B85A26]"
                />
              </div>

              <p className="text-xs font-mono text-slate-500 tabular-nums">
                Showing {filteredCourses.length} of {courses.length} programmes
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} distance={44} duration={0.76}>
            <div
              role="tablist"
              aria-label="Course Categories"
              className="flex flex-wrap items-center gap-2 mb-10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'All'}
                onClick={() => onSelectCategory('All')}
                className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  selectedCategory === 'All'
                    ? 'text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
                }`}
              >
                {selectedCategory === 'All' && (
                  <motion.span
                    layoutId="catalog-category-tab-bg"
                    transition={CRITICALLY_DAMPED_SPRING}
                    className="absolute inset-0 bg-[#0B0F17] rounded-lg"
                  />
                )}
                <span className="relative z-10">All Courses</span>
              </button>
              {COURSE_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => onSelectCategory(category)}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    selectedCategory === category
                      ? 'text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {selectedCategory === category && (
                    <motion.span
                      layoutId="catalog-category-tab-bg"
                      transition={CRITICALLY_DAMPED_SPRING}
                      className="absolute inset-0 bg-[#0B0F17] rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              ))}
            </div>
          </ScrollReveal>

          {filteredCourses.length === 0 ? (
            <ScrollReveal delay={0.1} distance={46} duration={0.75}>
              <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
                <p className="text-base font-display font-semibold text-[#0F172A]">
                  No programmes match "{searchQuery}"
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    onSelectCategory('All');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#B85A26] rounded-lg"
                >
                  Reset Filters
                </button>
              </div>
            </ScrollReveal>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedCategory}-${searchQuery}`}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: POWER3_OUT }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredCourses.map((course, idx) => {
                  const isSaved = savedSlugs.includes(course.slug);
                  return (
                    <ScrollReveal
                      key={`${selectedCategory}-${searchQuery}-${course.slug}`}
                      delay={(idx % 3) * 0.1}
                      distance={52}
                      duration={0.78}
                      immediate={idx < 3 && (selectedCategory !== 'All' || searchQuery !== '')}
                      className="flex"
                    >
                      <article className="group w-full bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:-translate-y-1 hover:border-slate-400 hover:shadow-md transition-all duration-200">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-xs text-slate-500">
                              {course.category} · {course.topics.length} Modules
                            </span>
                            <button
                              type="button"
                              onClick={() => onToggleSaveCourse(course.slug)}
                              aria-label={
                                isSaved
                                  ? `Remove ${course.title} from saved courses`
                                  : `Save ${course.title}`
                              }
                              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                                isSaved
                                  ? 'text-[#B85A26] bg-[#FDF6F2]'
                                  : 'text-slate-400 hover:text-slate-700'
                              }`}
                            >
                              <Bookmark className="w-4 h-4" />
                            </button>
                          </div>

                          <h2 className="text-xl font-display font-bold text-[#0F172A] mb-2.5 group-hover:text-[#B85A26] transition-colors duration-200">
                            {course.title}
                          </h2>
                          <p className="text-sm text-slate-600 leading-relaxed mb-4">
                            {course.shortDescription}
                          </p>

                          {course.projectSummary && (
                            <p className="text-xs text-slate-500 mb-4 pt-3 border-t border-slate-100">
                              Project focus: {course.projectSummary}
                            </p>
                          )}
                        </div>

                        <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => onNavigate(`/courses/${course.slug}`)}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#B85A26] transition-colors cursor-pointer"
                          >
                            <span>View Details</span>
                            <ArrowRight className="w-4 h-4 text-[#B85A26] transition-transform duration-150 group-hover:translate-x-1" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenCallback(course.title)}
                            className="px-3 py-1.5 text-xs font-semibold text-[#B85A26] hover:bg-[#FDF6F2] rounded-md transition-colors cursor-pointer"
                          >
                            Enquire
                          </button>
                        </div>
                      </article>
                    </ScrollReveal>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>
    </div>
  );
}
