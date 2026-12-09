import { useState } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';
import { PLACEMENT_PARTNERS, SUB_VENDOR_CLIENTS } from '../data/courses';
import type { ClientPartnerLogo } from '../types/copperr';
import { EditorialRule, ScrollReveal } from './MotionPrimitives';

const DISCOVERED_LOGO_ASSETS = import.meta.glob(
  '/src/assets/logos/**/*.{png,svg,jpg,jpeg,webp}',
  { eager: true, import: 'default' }
) as Record<string, string>;

function resolveLogoAssetUrl(item: ClientPartnerLogo): string | null {
  const direct = DISCOVERED_LOGO_ASSETS[item.assetPath];
  if (direct) return direct;
  const base = item.assetPath.replace(/\.[^/.]+$/, '');
  const extensions = ['.png', '.svg', '.webp', '.jpg', '.jpeg'];
  for (const ext of extensions) {
    const match = DISCOVERED_LOGO_ASSETS[`${base}${ext}`];
    if (match) return match;
  }
  return null;
}

interface LogoCardProps {
  item: ClientPartnerLogo;
  index: number;
}

function LogoTile({ item, index }: LogoCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const logoSrc = resolveLogoAssetUrl(item);
  const showImage = Boolean(logoSrc) && !imgFailed;
  const isClient = item.group === 'sub_vendor_client';

  return (
    <ScrollReveal
      delay={(index % 4) * 0.08}
      distance={48}
      duration={0.78}
      className="flex"
    >
      <div className="group w-full min-h-[144px] bg-white border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-between text-center transition-all duration-200 hover:scale-[1.02] motion-reduce:hover:scale-100 hover:border-slate-300 hover:shadow-md">
        {showImage && logoSrc ? (
          <>
            <div className="h-16 w-full flex items-center justify-center">
              <img
                src={logoSrc}
                alt={`${item.name} official logo`}
                loading="lazy"
                onError={() => setImgFailed(true)}
                className="max-h-16 max-w-[172px] w-auto h-auto object-contain"
              />
            </div>
            <p className="mt-3 text-xs font-semibold text-[#0F172A] leading-snug">
              {item.name}
            </p>
          </>
        ) : (
          <div className="my-auto flex flex-col items-center justify-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#FAFAFA] border border-slate-200 flex items-center justify-center text-[#B85A26]">
              {isClient ? (
                <GraduationCap className="w-4 h-4" />
              ) : (
                <Briefcase className="w-4 h-4" />
              )}
            </div>
            <p className="text-xs sm:text-sm font-display font-semibold text-[#0F172A] leading-snug">
              {item.name}
            </p>
          </div>
        )}
      </div>
    </ScrollReveal>
  );
}

export function ClientsAndPartnersSection() {
  return (
    <div id="clients-partners">
      {/* Group 1: Few of Our Clients (Sub-Vendor) */}
      <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <ScrollReveal delay={0} distance={45} duration={0.75}>
                <div className="flex items-center gap-3">
                  <EditorialRule />
                  <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                    Institutional Collaborations
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.11} distance={54} duration={0.84}>
                <h2
                  className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0F172A]"
                  style={{ textWrap: 'balance' }}
                >
                  Few of Our Clients (Sub-Vendor)
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.22} distance={50} duration={0.8}>
                <p className="text-base text-slate-600 leading-relaxed">
                  Institutions we collaborate with across engineering, arts, science, and university training deliveries.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.26} distance={42} duration={0.76}>
              <p className="text-xs font-mono text-slate-500 tabular-nums whitespace-nowrap">
                {SUB_VENDOR_CLIENTS.length} Institutions
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {SUB_VENDOR_CLIENTS.map((client, idx) => (
              <LogoTile key={client.id} item={client} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Group 2: Our Placement Partners */}
      <section className="bg-[#FAFAFA] py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <ScrollReveal delay={0} distance={45} duration={0.75}>
                <div className="flex items-center gap-3">
                  <EditorialRule />
                  <p className="text-xs font-mono tracking-wider text-[#B85A26]">
                    Industry Network
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.11} distance={54} duration={0.84}>
                <h2
                  className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0F172A]"
                  style={{ textWrap: 'balance' }}
                >
                  Our Placement Partners
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.22} distance={50} duration={0.8}>
                <p className="text-base text-slate-600 leading-relaxed">
                  Companies in our placement network where trained learners connect with technology career pathways.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.26} distance={42} duration={0.76}>
              <p className="text-xs font-mono text-slate-500 tabular-nums whitespace-nowrap">
                {PLACEMENT_PARTNERS.length} Companies
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {PLACEMENT_PARTNERS.map((partner, idx) => (
              <LogoTile key={partner.id} item={partner} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
