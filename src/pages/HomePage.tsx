import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, BookOpen, Building2, Check, Globe, Mail, Phone } from 'lucide-react';
import { ClientsAndPartnersSection } from '../components/ClientsAndPartnersSection';
import { EnquiryForm } from '../components/EnquiryForm';
import { InteractiveNetworkCanvas } from '../components/InteractiveNetworkCanvas';
import {
  CRITICALLY_DAMPED_SPRING,
  CurriculumMarquee,
  EditorialRule,
  ImageFrameReveal,
  POWER3_OUT,
  RollingDigitCounter,
  ScrollParallaxFrame,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { ResilientImage } from '../components/ResilientImage';
import {
  COMPANY_INFO,
  CORE_SERVICES,
  COURSE_CATEGORIES,
  GENERATED_IMAGES,
  INSTITUTIONAL_PARTNER_SECTORS,
  METHODOLOGY_STAGES,
  OFFICIAL_COURSES,
  PROJECT_THEMES,
} from '../data/courses';
import type { Course, CourseCategory } from '../types/copperr';

interface HomePageProps {
  courses: Course[];
  onNavigate: (path: string, category?: CourseCategory) => void;
  onOpenCallback: (courseTitle?: string) => void;
}

const CURRICULUM_MARQUEE_ITEMS = OFFICIAL_COURSES.map((c) => c.title);

export function HomePage({
  courses,
  onNavigate,
  onOpenCallback,
}: HomePageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | CourseCategory>('All');
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const reduced = useReducedMotion();

  const visibleCourses =
    selectedCategory === 'All'
      ? courses.filter((c) => c.isFeatured).slice(0, 6)
      : courses.filter((c) => c.category === selectedCategory);

  const activeStage = METHODOLOGY_STAGES[activeStageIdx] || METHODOLOGY_STAGES[0];
  const stageProgress = (activeStageIdx + 1) / METHODOLOGY_STAGES.length;

  return (
    <div>
      {/* 1. HERO SECTION — Preserved Copperr Particle-Network & Laser-Wave Interaction */}
      <section className="relative bg-[#05070C] text-white overflow-hidden">
        <InteractiveNetworkCanvas
          className="absolute inset-0 w-full h-full"
          density={70}
          globalListen={false}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 lg:pt-24 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-mono tracking-wider text-blue-300 mb-5">
                {COMPANY_INFO.tagline}
              </p>
              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.08] mb-6"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                Practical technology training built for real-world readiness.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
                {COMPANY_INFO.positioning}
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onOpenCallback()}
                  className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] active:translate-y-[0.5px] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request Callback</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/courses')}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore All Courses</span>
                  <ArrowRight className="w-4 h-4 text-blue-400 transition-transform duration-150 group-hover:translate-x-1" />
                </button>
              </div>
              <p className="mt-6 text-xs text-slate-400">
                Move your pointer to interact with nodes or click anywhere in the backdrop to trigger a laser-wave pulse.
              </p>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-xl overflow-hidden border border-white/15 bg-[#0C101B] min-h-[260px] lg:min-h-[380px] shadow-2xl">
                <ResilientImage
                  src={GENERATED_IMAGES.heroStudio}
                  alt="Copperr Technology modern training and engineering lab studio"
                  fallbackTitle="Copperr Technology Studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3-column capability strip with Hurricane Labs rolling numeric reels */}
          <StaggerGroup className="mt-14 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <StaggerItem index={0} baseDelay={0.04} stepDelay={0.11} distance={45}>
              <p className="text-xl sm:text-2xl font-display font-bold text-white tabular-nums">
                <RollingDigitCounter target={14} /> Programmes
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Python, Java, DSA, AI/ML, Gen AI, Data, Full Stack & Cloud
              </p>
            </StaggerItem>
            <StaggerItem index={1} baseDelay={0.04} stepDelay={0.11} distance={45}>
              <p className="text-xl sm:text-2xl font-display font-bold text-white tabular-nums">
                <RollingDigitCounter target={4} /> Service Lines
              </p>
              <p className="mt-1 text-sm text-slate-400">
                College, Corporate, Workshops & Project Training
              </p>
            </StaggerItem>
            <StaggerItem index={2} baseDelay={0.04} stepDelay={0.11} distance={45}>
              <p className="text-xl sm:text-2xl font-display font-bold text-white tabular-nums">
                <RollingDigitCounter target={5} />-Stage Method
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Understand · Observe · Practise · Apply · Evaluate
              </p>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION — Split Editorial with Scroll Parallax & Masked Reveal */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <ScrollParallaxFrame offset={12}>
                <ImageFrameReveal delay={0.18} duration={0.88}>
                  <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3]">
                    <ResilientImage
                      src={GENERATED_IMAGES.aboutCampus}
                      alt="Students collaborating with mentor during practical engineering session"
                      fallbackTitle="Campus Training Session"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </ImageFrameReveal>
              </ScrollParallaxFrame>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <ScrollReveal delay={0} distance={45} duration={0.75}>
                <div className="flex items-center gap-3">
                  <EditorialRule />
                  <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                    About Copperr Technology
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.11} distance={54} duration={0.84}>
                <h2
                  className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0F172A]"
                  style={{ textWrap: 'balance' }}
                >
                  Helping learners and organisations approach technology with clarity and practice.
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.22} distance={52} duration={0.82} className="space-y-4">
                <p className="text-base text-slate-600 leading-relaxed">
                  {COMPANY_INFO.intro}
                </p>
                <p className="text-base text-slate-600 leading-relaxed">
                  {COMPANY_INFO.vision}
                </p>
              </ScrollReveal>

              <StaggerGroup className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-slate-200">
                {COMPANY_INFO.values.slice(0, 3).map((v, idx) => (
                  <StaggerItem key={v.title} index={idx} baseDelay={0.08} stepDelay={0.11} distance={46} className="pt-4">
                    <h3 className="text-sm font-display font-bold text-[#0F172A]">
                      {v.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {v.description}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              <ScrollReveal delay={0.34} distance={46} duration={0.78}>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#B85A26] hover:text-[#9A4618] transition-colors cursor-pointer"
                >
                  <span>Read our purpose, mission & operating values</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES — Per-Row/Card Triggered Sequence with Tactile Hover Elevation */}
      <section className="bg-[#FAFAFA] py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <ScrollReveal delay={0} distance={45} duration={0.75}>
                <div className="flex items-center gap-3">
                  <EditorialRule />
                  <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                    Core Services
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.11} distance={54} duration={0.84}>
                <h2
                  className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0F172A]"
                  style={{ textWrap: 'balance' }}
                >
                  Training programmes designed around institutional and enterprise needs.
                </h2>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={0.28} distance={45} duration={0.78}>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#B85A26] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View all service lines</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </button>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_SERVICES.map((service, idx) => (
              <ScrollReveal
                key={service.number}
                delay={(idx % 2) * 0.11}
                distance={54}
                duration={0.8}
                className="flex"
              >
                <div className="group w-full bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-slate-400 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                      <span className="font-mono font-semibold text-[#B85A26]">
                        {service.number}.
                      </span>
                      <span className="truncate max-w-[200px]">{service.audience}</span>
                    </div>
                    <h3 className="text-lg font-display font-bold text-[#0F172A] mb-2.5 group-hover:text-[#B85A26] transition-colors duration-200">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {service.summary}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-4 border-t border-slate-100 text-xs text-slate-600">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#B85A26] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TECHNOLOGY TRAINING PROGRAMMES — Shared Layout Tabs + Course Grid + Marquee */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-3">
              <ScrollReveal delay={0} distance={45} duration={0.75}>
                <div className="flex items-center gap-3">
                  <EditorialRule />
                  <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                    Technology Training
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.11} distance={54} duration={0.84}>
                <h2
                  className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0F172A]"
                  style={{ textWrap: 'balance' }}
                >
                  Industry-relevant technical programmes with hands-on labs.
                </h2>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={0.28} distance={45} duration={0.78}>
              <button
                type="button"
                onClick={() => onNavigate('/courses')}
                className="group inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F172A] border border-slate-300 hover:border-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Browse All 14 Courses</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
              </button>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.18} distance={45} duration={0.75}>
            <div
              role="tablist"
              aria-label="Filter training programmes by category"
              className="flex flex-wrap items-center gap-2 mb-10"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'All'}
                onClick={() => setSelectedCategory('All')}
                className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  selectedCategory === 'All'
                    ? 'text-white'
                    : 'bg-slate-100 text-slate-600 hover:text-[#0F172A]'
                }`}
              >
                {selectedCategory === 'All' && (
                  <motion.span
                    layoutId="home-course-tab-bg"
                    transition={CRITICALLY_DAMPED_SPRING}
                    className="absolute inset-0 bg-[#0B0F17] rounded-lg"
                  />
                )}
                <span className="relative z-10">Featured Programmes</span>
              </button>
              {COURSE_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    selectedCategory === category
                      ? 'text-white'
                      : 'bg-slate-100 text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  {selectedCategory === category && (
                    <motion.span
                      layoutId="home-course-tab-bg"
                      transition={CRITICALLY_DAMPED_SPRING}
                      className="absolute inset-0 bg-[#0B0F17] rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.22} distance={56} duration={0.85}>
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedCategory}
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: POWER3_OUT }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {visibleCourses.map((course, idx) => (
                  <motion.article
                    key={course.slug}
                    initial={reduced ? false : { opacity: 0, y: 42 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: Math.min(idx, 6) * 0.09,
                      ease: POWER3_OUT,
                    }}
                    className="group bg-[#FAFAFA] border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:-translate-y-1 hover:border-slate-400 hover:bg-white hover:shadow-md transition-all duration-200"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                        <span>{course.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{course.topics.length} Core Modules</span>
                      </div>
                      <h3 className="text-xl font-display font-bold text-[#0F172A] mb-2.5 group-hover:text-[#B85A26] transition-colors duration-200">
                        {course.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">
                        {course.shortDescription}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/courses/${course.slug}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#B85A26] transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4 text-[#B85A26]" />
                        <span>Syllabus & Outcomes</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenCallback(course.title)}
                        className="text-xs font-semibold text-[#B85A26] hover:text-[#9A4618] cursor-pointer"
                      >
                        Enquire
                      </button>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </AnimatePresence>
          </ScrollReveal>

          {/* Hurricane Labs-style smooth horizontal track ribbon */}
          <ScrollReveal delay={0.28} distance={42} duration={0.8} className="mt-12 pt-8 border-t border-slate-100">
            <CurriculumMarquee items={CURRICULUM_MARQUEE_ITEMS} />
          </ScrollReveal>
        </div>
      </section>

      {/* 5. TRAINING METHODOLOGY — Connected 5-Stage Sequential Process */}
      <section className="bg-[#0B0F17] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <ScrollReveal delay={0} distance={45} duration={0.75}>
              <div className="flex items-center gap-3">
                <EditorialRule colorClass="bg-[#D97736]" />
                <p className="text-xs font-mono tracking-wider text-[#D97736]">
                  Training Methodology
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.11} distance={54} duration={0.84}>
              <h2
                className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Five connected stages from comprehension to verified mastery.
              </h2>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.16} distance={48} duration={0.78}>
            <div className="relative mb-6">
              <div className="hidden sm:block h-[2px] bg-white/10 rounded-full mb-5 overflow-hidden">
                <motion.div
                  animate={{ scaleX: stageProgress }}
                  transition={{ duration: 0.35, ease: POWER3_OUT }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-full bg-[#D97736]"
                />
              </div>

              <StaggerGroup className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {METHODOLOGY_STAGES.map((stage, idx) => {
                  const active = idx === activeStageIdx;
                  const completed = idx <= activeStageIdx;
                  return (
                    <StaggerItem
                      key={stage.step}
                      index={idx}
                      baseDelay={0.04}
                      stepDelay={0.09}
                      distance={46}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveStageIdx(idx)}
                        className={`relative w-full text-left p-4 rounded-xl border transition-colors duration-200 cursor-pointer ${
                          active
                            ? 'bg-[#1A2333] border-[#D97736] text-white'
                            : completed
                            ? 'bg-[#111824] border-white/25 text-slate-200 hover:border-white/40'
                            : 'bg-[#111824] border-white/10 text-slate-400 hover:border-white/25 hover:text-slate-200'
                        }`}
                      >
                        <span className="block text-xs font-mono text-[#D97736] mb-1 tabular-nums">
                          {stage.step}
                        </span>
                        <span className="block text-base font-display font-bold">
                          {stage.title}
                        </span>
                      </button>
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.28} distance={54} duration={0.84}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.step}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: POWER3_OUT }}
                className="bg-[#111824] border border-white/10 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                <div>
                  <p className="text-xs font-mono text-[#D97736] mb-2">
                    Stage {activeStage.step} of 05
                  </p>
                  <h3 className="text-2xl font-display font-bold text-white mb-3">
                    {activeStage.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {activeStage.summary}
                  </p>
                </div>
                <div className="pt-4 lg:pt-0 lg:border-l lg:border-white/10 lg:pl-8">
                  <p className="text-xs font-semibold text-slate-400 mb-2">
                    Learner Activity
                  </p>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {activeStage.learnerAction}
                  </p>
                </div>
                <div className="pt-4 lg:pt-0 lg:border-l lg:border-white/10 lg:pl-8">
                  <p className="text-xs font-semibold text-slate-400 mb-2">
                    Instructor Guidance
                  </p>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {activeStage.mentorFocus}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. PROJECTS & PRACTICAL LEARNING */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-14">
            <div className="lg:col-span-6 space-y-4">
              <ScrollReveal delay={0} distance={45} duration={0.75}>
                <div className="flex items-center gap-3">
                  <EditorialRule />
                  <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                    Projects & Assessment
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.11} distance={54} duration={0.84}>
                <h2
                  className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0F172A]"
                  style={{ textWrap: 'balance' }}
                >
                  Applied projects paired with structured assessment and mentor feedback.
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.22} distance={50} duration={0.8}>
                <p className="text-base text-slate-600 leading-relaxed">
                  Learners translate classroom logic into functional codebases evaluated through code walkthroughs, edge-case checks, and iterative progress tracking.
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6">
              <ImageFrameReveal delay={0.22} duration={0.88}>
                <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[16/9]">
                  <ResilientImage
                    src={GENERATED_IMAGES.practicalLab}
                    alt="Software engineering workstation displaying Python code and analytical evaluation plots"
                    fallbackTitle="Practical Engineering Lab"
                    className="w-full h-full object-cover"
                  />
                </div>
              </ImageFrameReveal>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECT_THEMES.map((proj, idx) => (
              <ScrollReveal
                key={proj.title}
                delay={(idx % 3) * 0.11}
                distance={54}
                duration={0.8}
                className="flex"
              >
                <div className="w-full bg-[#FAFAFA] border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:-translate-y-1 hover:bg-white hover:border-slate-300 hover:shadow-md transition-all duration-200">
                  <div>
                    <p className="text-xs font-mono text-[#B85A26] mb-2">
                      {proj.track}
                    </p>
                    <h3 className="text-lg font-display font-bold text-[#0F172A] mb-2">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {proj.description}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 pt-3 border-t border-slate-100">
                    {proj.skillsApplied.join(' · ')}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLIENTS & INSTITUTIONAL PARTNERS — Sticky Header + Row-by-Row Partner Cards */}
      <section className="bg-[#FAFAFA] py-20 lg:py-24 border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
              <ScrollReveal delay={0} distance={45} duration={0.75}>
                <div className="flex items-center gap-3">
                  <EditorialRule />
                  <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                    Who We Work With
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.11} distance={54} duration={0.84}>
                <h2
                  className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0F172A]"
                  style={{ textWrap: 'balance' }}
                >
                  Partnering with academic institutions and enterprise engineering teams.
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.22} distance={50} duration={0.8}>
                <p className="text-base text-slate-600 leading-relaxed">
                  Every training engagement is scoped collaboratively with academic placement cells, department heads, or corporate L&D teams to align syllabus depth with real cohort goals.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.34} distance={45} duration={0.78}>
                <button
                  type="button"
                  onClick={() => onNavigate('/corporate')}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#B85A26] hover:text-[#9A4618] cursor-pointer"
                >
                  <span>Corporate & Institutional Solutions</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </button>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {INSTITUTIONAL_PARTNER_SECTORS.map((item, idx) => (
                <ScrollReveal
                  key={item.sector}
                  delay={(idx % 2) * 0.12}
                  distance={54}
                  duration={0.82}
                  className="flex"
                >
                  <div className="w-full p-6 bg-white border border-slate-200 rounded-xl space-y-2 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm transition-all duration-200">
                    <Building2 className="w-5 h-5 text-[#B85A26]" />
                    <h3 className="text-base font-display font-bold text-[#0F172A]">
                      {item.sector}
                    </h3>
                    <p className="text-xs font-medium text-slate-500">{item.scope}</p>
                    <p className="text-sm text-slate-600 leading-relaxed pt-1">
                      {item.engagement}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. OUR CLIENTS & PARTNERS — Sub-Vendor Clients & Placement Partners */}
      <ClientsAndPartnersSection />

      {/* 9. CONTACT & ENQUIRY SECTION */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <ScrollReveal delay={0} distance={45} duration={0.75}>
                <div className="flex items-center gap-3">
                  <EditorialRule />
                  <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                    Get in Touch
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.11} distance={54} duration={0.84}>
                <h2
                  className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0F172A]"
                  style={{ textWrap: 'balance' }}
                >
                  Plan a programme for your campus or team.
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.22} distance={50} duration={0.8}>
                <p className="text-base text-slate-600 leading-relaxed">
                  Reach out to discuss curriculum alignment, integrated campus training, technical workshops, or corporate upskilling cohorts.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.32} distance={46} duration={0.78}>
                <div className="space-y-4 pt-4 border-t border-slate-200 text-sm">
                  <div className="flex items-center gap-3 text-slate-700">
                    <Phone className="w-4 h-4 text-[#B85A26] shrink-0" />
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                      className="font-medium hover:text-[#B85A26] tabular-nums"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700">
                    <Mail className="w-4 h-4 text-[#B85A26] shrink-0" />
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-medium hover:text-[#B85A26]"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700">
                    <Globe className="w-4 h-4 text-[#B85A26] shrink-0" />
                    <a
                      href={COMPANY_INFO.website}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium hover:text-[#B85A26]"
                    >
                      {COMPANY_INFO.displayWebsite}
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal
              delay={0.24}
              distance={56}
              duration={0.86}
              className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
            >
              <EnquiryForm submitLabel="Submit Enquiry" />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
