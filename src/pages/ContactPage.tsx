import { ArrowRight, Globe, Mail, Phone } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  InnerPageHero,
  ScrollReveal,
} from '../components/MotionPrimitives';
import { COMPANY_INFO } from '../data/courses';

interface ContactPageProps {
  onOpenCallback: () => void;
}

export function ContactPage({ onOpenCallback }: ContactPageProps) {
  return (
    <div>
      <InnerPageHero
        kicker="Contact Us"
        title="Connect with Copperr Technology"
        description="Reach out for institutional campus programmes, corporate upskilling workshops, or individual course enquiries."
      />

      <section className="bg-[#FAFAFA] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <ScrollReveal delay={0} distance={52} duration={0.82} className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-xl font-display font-bold text-[#0F172A] mb-2">
                  {COMPANY_INFO.name}
                </h2>
                <p className="text-xs font-mono text-[#B85A26]">
                  {COMPANY_INFO.tagline}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#B85A26] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Phone</p>
                    <a
                      href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                      className="font-semibold text-[#0F172A] hover:text-[#B85A26] tabular-nums"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#B85A26] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Email</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-semibold text-[#0F172A] hover:text-[#B85A26]"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-[#B85A26] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Website</p>
                    <a
                      href={COMPANY_INFO.website}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-[#0F172A] hover:text-[#B85A26]"
                    >
                      {COMPANY_INFO.displayWebsite}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-500 mb-3">
                  Prefer a scheduled phone conversation?
                </p>
                <button
                  type="button"
                  onClick={onOpenCallback}
                  className="group w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-[#0B0F17] hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  <span>Open Quick Callback Form</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal
            delay={0.14}
            distance={54}
            duration={0.84}
            className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
          >
            <h2 className="text-xl font-display font-bold text-[#0F172A] mb-6">
              Send an Enquiry
            </h2>
            <EnquiryForm submitLabel="Send Message" />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
