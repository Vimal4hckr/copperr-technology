import { ArrowRight, Check } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  EditorialRule,
  InnerPageHero,
  ScrollReveal,
} from '../components/MotionPrimitives';
import { ResilientImage } from '../components/ResilientImage';
import { GENERATED_IMAGES } from '../data/courses';

interface CorporatePageProps {
  onNavigate: (path: string) => void;
}

const CORPORATE_TRACKS = [
  {
    title: 'Applied Generative AI & Engineering Productivity',
    audience: 'Software, Data & Product Teams',
    points: [
      'Grounded LLM workflows, retrieval pipelines, and prompt safety guardrails',
      'Evaluating outputs and building structured automation tools responsibly',
    ],
  },
  {
    title: 'Cloud Infrastructure & DevOps on AWS',
    audience: 'Platform, Operations & Backend Engineers',
    points: [
      'Container workflows, Linux troubleshooting, IAM hygiene, and CI/CD pipelines',
      'Practical reliability practices and rollback verification',
    ],
  },
  {
    title: 'Data Analytics, Engineering & Business Intelligence',
    audience: 'Analysts, Business Operations & Non-IT Teams',
    points: [
      'SQL querying, ETL pipeline design, and KPI visualization clarity',
      'Turning operational tables into concise executive decision reports',
    ],
  },
  {
    title: 'End-to-End QA Automation with Playwright & Gen AI',
    audience: 'QA Engineers & Release Teams',
    points: [
      'Resilient cross-browser test suites, trace debugging, and CI gating',
      'Accelerating test authoring and maintenance without fragile selectors',
    ],
  },
];

export function CorporatePage({ onNavigate }: CorporatePageProps) {
  return (
    <div>
      <InnerPageHero
        kicker="Corporate & MNC Training"
        title="Practical upskilling for engineering, data, and non-IT teams."
        description="Instructor-led technical workshops, onboarding bootcamps, and custom team programmes tailored to your stack, tools, and operational goals."
        actions={
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#corporate-enquiry"
              className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#B85A26] hover:bg-[#9A4618] rounded-lg transition-colors"
            >
              <span>Request Corporate Proposal</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/courses')}
              className="px-4 py-2.5 text-sm font-semibold text-slate-200 border border-white/20 hover:border-white rounded-lg transition-colors cursor-pointer"
            >
              Browse Technical Catalog
            </button>
          </div>
        }
        media={
          <div className="rounded-xl overflow-hidden border border-white/10 aspect-[4/3]">
            <ResilientImage
              src={GENERATED_IMAGES.corporateWorkshop}
              alt="Enterprise engineering team participating in a Copperr Technology training workshop"
              fallbackTitle="Corporate & MNC Training Workshop"
              className="w-full h-full object-cover"
            />
          </div>
        }
      />

      <section className="bg-white py-16 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <ScrollReveal delay={0} distance={45} duration={0.75}>
              <div className="space-y-3">
                <EditorialRule />
                <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                  Enterprise Capability Tracks
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.11} distance={54} duration={0.84}>
              <h2 className="text-3xl font-display font-bold text-[#0F172A]">
                Designed around real workflows rather than generic slide decks.
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORPORATE_TRACKS.map((track, idx) => (
              <ScrollReveal
                key={track.title}
                delay={(idx % 2) * 0.12}
                distance={54}
                duration={0.82}
                className="flex"
              >
                <div className="w-full p-6 bg-[#FAFAFA] border border-slate-200 rounded-xl space-y-4 hover:-translate-y-1 hover:bg-white hover:border-slate-400 hover:shadow-md transition-all duration-200">
                  <div>
                    <p className="text-xs font-mono text-[#B85A26] mb-1">
                      {track.audience}
                    </p>
                    <h3 className="text-xl font-display font-bold text-[#0F172A]">
                      {track.title}
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {track.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#B85A26] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="corporate-enquiry" className="bg-[#FAFAFA] py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-2">
            <ScrollReveal delay={0} distance={45} duration={0.75}>
              <div className="space-y-2">
                <EditorialRule />
                <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                  Custom Team Engagement
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.11} distance={54} duration={0.84}>
              <h2 className="text-3xl font-display font-bold text-[#0F172A]">
                Discuss a corporate training schedule
              </h2>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2} distance={54} duration={0.84}>
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
              <EnquiryForm
                defaultType="corporate_training"
                defaultCourseTitle="Corporate & MNC Training"
                submitLabel="Submit Corporate Enquiry"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
