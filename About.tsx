import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, type Language, type TranslationBundle } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SpaVisual } from './SpaVisual';
import { WhatsAppIcon } from './LouSpaLogo';

interface AboutProps {
  lang: Language;
  t: TranslationBundle;
}

export function About({ lang, t }: AboutProps) {
  const whatsappHref = buildWhatsAppUrl(lang);

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-[#E9E2D6] py-24 md:py-32 border-b border-[#292923]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Large architectural portrait */}
          <div className="lg:col-span-6">
            <div className="aspect-[3/4] lg:h-full w-full overflow-hidden rounded-2xl">
              <SpaVisual
                src={BUSINESS_INFO.images.about}
                alt={t.about.imageAlt}
                variant="about"
                className="w-full h-full"
                imgClassName="object-center"
              />
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-center lg:py-8">
            <p className="text-xs tracking-[0.2em] text-[#454C38] font-medium mb-4">
              {t.about.eyebrow}
            </p>

            <h2 className="font-editorial text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.12] text-[#292923] font-normal mb-8">
              {t.about.heading}
            </h2>

            <div className="space-y-6 text-base sm:text-[1.03rem] leading-[1.82] text-[#292923]/82 max-w-prose mb-10">
              {t.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-8 border-t border-[#292923]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <p className="text-sm text-[#5E5B52]">{t.about.locationNote}</p>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm font-medium text-[#454C38] hover:text-[#292923] transition-colors whitespace-nowrap group"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span className="underline decoration-[#B59A6A] underline-offset-4">
                  {t.about.ctaLabel}
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#B59A6A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
