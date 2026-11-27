import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BUSINESS_INFO,
  type Language,
  type ServiceId,
  type TranslationBundle,
} from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { SpaVisual } from './SpaVisual';
import { WhatsAppIcon } from './LouSpaLogo';

interface ServicesProps {
  lang: Language;
  t: TranslationBundle;
}

const SERVICE_IMAGE_MAP: Record<ServiceId, string> = {
  hammam: BUSINESS_INFO.images.hammam,
  massage: BUSINESS_INFO.images.massage,
  spa: BUSINESS_INFO.images.spa,
};

const SERVICE_POSITION_MAP: Record<ServiceId, string> = {
  hammam: 'object-[center_62%]',
  massage: 'object-[center_68%]',
  spa: 'object-[center_72%]',
};

export function Services({ lang, t }: ServicesProps) {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-[#F8F6F0] py-24 md:py-32 border-b border-[#292923]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <p className="text-xs tracking-[0.2em] text-[#B59A6A] font-medium mb-4">
            {t.servicesSection.eyebrow}
          </p>
          <h2 className="font-editorial text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.12] text-[#292923] font-normal mb-5">
            {t.servicesSection.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#5E5B52] leading-relaxed">
            {t.servicesSection.subtitle}
          </p>
        </div>

        {/* Three alternating editorial presentations */}
        <div className="space-y-20 md:space-y-28">
          {t.servicesSection.items.map((service, index) => {
            const isReversed = index % 2 === 1;
            const serviceWhatsAppUrl = buildWhatsAppUrl(lang, {
              service: service.whatsappServiceName,
            });
            const hasOptionalMeta =
              Boolean(service.priceNote.trim()) || Boolean(service.durationNote.trim());

            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch pt-12 md:pt-16 border-t border-[#292923]/12 first:border-t-0 first:pt-0"
              >
                {/* Photography Column */}
                <div
                  className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="aspect-[4/4] sm:aspect-[5/4] lg:aspect-[4/3] w-full overflow-hidden rounded-2xl group">
                    <SpaVisual
                      src={SERVICE_IMAGE_MAP[service.id]}
                      alt={service.imageAlt}
                      variant={service.id}
                      className="w-full h-full"
                      imgClassName={`${SERVICE_POSITION_MAP[service.id]} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                    />
                  </div>
                </div>

                {/* Editorial Narrative Column */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-4 mb-5">
                    <span className="font-editorial text-2xl text-[#B59A6A] tabular-nums">
                      {service.number}
                    </span>
                    <span className="h-px w-10 bg-[#B59A6A]/60" aria-hidden="true" />
                  </div>

                  <h3 className="font-editorial text-[clamp(1.85rem,3vw,2.75rem)] leading-[1.15] text-[#292923] font-normal mb-5">
                    {service.title}
                  </h3>

                  <p className="text-[0.98rem] leading-[1.78] text-[#5E5B52] mb-7 max-w-prose">
                    {service.description}
                  </p>

                  {/* Editable confirmed price/duration line — renders only when configured */}
                  {hasOptionalMeta && (
                    <div className="flex flex-wrap items-center gap-2 text-sm text-[#292923] mb-7 tabular-nums">
                      {service.durationNote && <span>{service.durationNote}</span>}
                      {service.durationNote && service.priceNote && (
                        <span aria-hidden="true" className="text-[#B59A6A]">
                          ·
                        </span>
                      )}
                      {service.priceNote && (
                        <span className="font-medium">{service.priceNote}</span>
                      )}
                    </div>
                  )}

                  <div>
                    <a
                      href={serviceWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 bg-[#454C38] hover:bg-[#363C2B] text-[#F8F6F0] px-7 py-3.5 rounded-full text-sm font-medium tracking-[0.02em] transition-colors duration-150 whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>{service.ctaLabel}</span>
                      <ArrowUpRight
                        className="w-4 h-4 opacity-80 shrink-0 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
