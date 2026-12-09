import { ArrowRight, Check } from 'lucide-react';
import {
  InnerPageHero,
  ScrollReveal,
} from '../components/MotionPrimitives';
import { CORE_SERVICES } from '../data/courses';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
  onOpenCallback: (courseTitle?: string) => void;
}

export function ServicesPage({ onNavigate, onOpenCallback }: ServicesPageProps) {
  return (
    <div>
      <InnerPageHero
        kicker="Our Services"
        title="Customised training delivery for campuses, institutions, and enterprises."
        description="From focused technical workshops to semester-aligned campus engineering tracks, each service is structured around real cohort baselines and practical outcomes."
      />

      <section className="bg-[#FAFAFA] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {CORE_SERVICES.map((service, idx) => (
            <ScrollReveal
              key={service.number}
              delay={idx === 0 ? 0 : 0.04}
              distance={54}
              duration={0.82}
            >
              <div className="group bg-white border border-slate-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-md">
                <div className="lg:col-span-5 space-y-2">
                  <p className="text-xs font-mono text-[#B85A26]">
                    {service.number}. {service.audience}
                  </p>
                  <h2 className="text-2xl font-display font-bold text-[#0F172A] group-hover:text-[#B85A26] transition-colors duration-200">
                    {service.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed pt-1">
                    {service.summary}
                  </p>
                </div>
                <div className="lg:col-span-5 space-y-2.5">
                  <p className="text-xs font-semibold text-slate-500">
                    Key Programme Components
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#B85A26] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-2 flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onOpenCallback(service.title)}
                    className="group/btn inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] active:translate-y-[0.5px] rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <ScrollReveal delay={0.08} distance={54} duration={0.85}>
            <div className="bg-[#0B0F17] text-white rounded-xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-2 max-w-2xl">
                <ScrollReveal delay={0.14} distance={40} duration={0.72}>
                  <p className="text-xs font-mono text-[#D97736]">
                    Institutional & Corporate Planning
                  </p>
                </ScrollReveal>
                <ScrollReveal delay={0.22} distance={48} duration={0.78}>
                  <h3 className="text-2xl font-display font-bold">
                    Need a structured technical training schedule?
                  </h3>
                </ScrollReveal>
                <ScrollReveal delay={0.3} distance={46} duration={0.78}>
                  <p className="text-sm text-slate-300">
                    Explore our full technical course catalog or connect with our team to tailor a curriculum around your cohort schedule.
                  </p>
                </ScrollReveal>
              </div>
              <ScrollReveal delay={0.36} distance={42} duration={0.75}>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/courses')}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white cursor-pointer"
                  >
                    <span>Browse Courses</span>
                    <ArrowRight className="w-4 h-4 text-[#D97736] transition-transform duration-150 group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCallback('Custom Training Programme')}
                    className="group inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Request Syllabus Discussion</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </button>
                </div>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
