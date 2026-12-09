import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import {
  CRITICALLY_DAMPED_SPRING,
  EditorialRule,
  ImageFrameReveal,
  InnerPageHero,
  POWER3_OUT,
  ScrollParallaxFrame,
  ScrollReveal,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { ResilientImage } from '../components/ResilientImage';
import {
  COMPANY_INFO,
  GENERATED_IMAGES,
  INSTITUTIONAL_PARTNER_SECTORS,
} from '../data/courses';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenCallback: () => void;
}

export function AboutPage({ onNavigate, onOpenCallback }: AboutPageProps) {
  const [activeValueIdx, setActiveValueIdx] = useState(0);
  const reduced = useReducedMotion();
  const activeValue = COMPANY_INFO.values[activeValueIdx] || COMPANY_INFO.values[0];

  return (
    <div>
      <InnerPageHero
        kicker="About Us"
        title="Structured, understandable, and practice-oriented technology education."
        description={COMPANY_INFO.intro}
      />

      {/* Purpose, Vision & Controlled Parallax Photography */}
      <section className="bg-white py-16 lg:py-24 border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <ScrollReveal delay={0} distance={45} duration={0.75}>
                <div className="flex items-center gap-3">
                  <EditorialRule />
                  <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                    Our Purpose
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.11} distance={54} duration={0.84}>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
                  Closing the gap between academic concepts and applied execution.
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={0.22} distance={50} duration={0.8}>
                <p className="text-base text-slate-600 leading-relaxed">
                  {COMPANY_INFO.positioning}
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.32} distance={48} duration={0.8}>
              <div className="pt-6 border-t border-slate-200 space-y-2">
                <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                  Our Vision
                </p>
                <p className="text-base text-slate-700 leading-relaxed">
                  {COMPANY_INFO.vision}
                </p>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6">
            <ScrollParallaxFrame offset={12}>
              <ImageFrameReveal delay={0.2} duration={0.88}>
                <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3]">
                  <ResilientImage
                    src={GENERATED_IMAGES.aboutCampus}
                    alt="Copperr Technology mentor guiding campus students in practical programming"
                    fallbackTitle="Copperr Technology Campus Mentoring"
                    className="w-full h-full object-cover"
                  />
                </div>
              </ImageFrameReveal>
            </ScrollParallaxFrame>
          </div>
        </div>
      </section>

      {/* Mission — Sticky Left + Sequential Bottom-to-Top Steps */}
      <section className="bg-[#FAFAFA] py-16 lg:py-24 border-b border-slate-200 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
            <ScrollReveal delay={0} distance={45} duration={0.75}>
              <div className="space-y-3">
                <EditorialRule />
                <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                  Our Mission
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.11} distance={54} duration={0.84}>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
                How we design and deliver every training engagement.
              </h2>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {COMPANY_INFO.mission.map((item, idx) => (
              <ScrollReveal
                key={item}
                delay={0.04}
                distance={50}
                duration={0.8}
              >
                <div className="p-5 bg-white border border-slate-200 rounded-xl flex items-start gap-4 hover:border-slate-300 transition-colors">
                  <span className="font-mono text-sm font-semibold text-[#B85A26] tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="text-base text-slate-800">{item}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Operating Values — Hurricane Labs Layered Card Deck Presentation */}
      <section className="bg-white py-16 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-3">
            <ScrollReveal delay={0} distance={45} duration={0.75}>
              <div className="space-y-3">
                <EditorialRule />
                <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                  Operating Values
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.11} distance={54} duration={0.84}>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
                Principles guiding our classrooms, labs, and assessments.
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <StaggerGroup className="lg:col-span-5 flex flex-col gap-2">
              {COMPANY_INFO.values.map((val, idx) => {
                const selected = idx === activeValueIdx;
                return (
                  <StaggerItem
                    key={val.title}
                    index={idx}
                    baseDelay={0.06}
                    stepDelay={0.1}
                    distance={44}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveValueIdx(idx)}
                      className={`relative w-full text-left px-5 py-4 rounded-xl border transition-colors duration-150 flex items-center justify-between cursor-pointer ${
                        selected
                          ? 'text-white border-[#0B0F17]'
                          : 'bg-[#FAFAFA] text-[#0F172A] border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="about-value-active-bg"
                          transition={CRITICALLY_DAMPED_SPRING}
                          className="absolute inset-0 bg-[#0B0F17] rounded-xl"
                        />
                      )}
                      <span className="relative z-10 font-display font-bold text-base">
                        0{idx + 1}. {val.title}
                      </span>
                      <ArrowRight
                        className={`relative z-10 w-4 h-4 transition-transform duration-150 ${
                          selected ? 'text-[#D97736] translate-x-0.5' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>

            {/* Stacked card plate visual inspired by Hurricane Labs Card Deck */}
            <ScrollReveal delay={0.22} distance={54} duration={0.84} className="lg:col-span-7 relative pt-3">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-x-4 top-0 h-8 bg-slate-100 border border-slate-200 rounded-t-xl"
              />
              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeValue.title}
                    initial={reduced ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: POWER3_OUT }}
                    className="bg-[#FAFAFA] border border-slate-200 rounded-xl p-8 sm:p-10 space-y-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-mono text-[#B85A26]">
                        Operating Principle 0{activeValueIdx + 1} / 0{COMPANY_INFO.values.length}
                      </p>
                      <div className="flex items-center gap-1.5">
                        {COMPANY_INFO.values.map((v, idx) => (
                          <button
                            key={v.title}
                            type="button"
                            aria-label={`View principle ${v.title}`}
                            onClick={() => setActiveValueIdx(idx)}
                            className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                              idx === activeValueIdx
                                ? 'w-6 bg-[#B85A26]'
                                : 'w-2 bg-slate-300 hover:bg-slate-400'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <h3 className="text-2xl font-display font-bold text-[#0F172A]">
                      {activeValue.title}
                    </h3>
                    <p className="text-base text-slate-600 leading-relaxed">
                      {activeValue.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="bg-[#FAFAFA] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <ScrollReveal delay={0} distance={45} duration={0.75}>
                <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                  Who We Work With
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.11} distance={54} duration={0.84}>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
                  Colleges, universities, and corporate teams across IT and non-IT tracks.
                </h2>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={0.24} distance={45} duration={0.78}>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/courses')}
                  className="px-4 py-2 text-sm font-semibold border border-slate-300 bg-white hover:border-slate-900 rounded-lg transition-colors cursor-pointer"
                >
                  Explore Courses
                </button>
                <button
                  type="button"
                  onClick={onOpenCallback}
                  className="group inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Request Callback</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </button>
              </div>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INSTITUTIONAL_PARTNER_SECTORS.map((partner, idx) => (
              <ScrollReveal
                key={partner.sector}
                delay={(idx % 2) * 0.12}
                distance={54}
                duration={0.82}
                className="flex"
              >
                <div className="w-full bg-white border border-slate-200 rounded-xl p-6 space-y-2 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm transition-all duration-200">
                  <div className="flex items-center gap-2 text-[#B85A26]">
                    <Check className="w-4 h-4" />
                    <span className="text-xs font-mono">{partner.scope}</span>
                  </div>
                  <h3 className="text-lg font-display font-bold text-[#0F172A]">
                    {partner.sector}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {partner.engagement}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
