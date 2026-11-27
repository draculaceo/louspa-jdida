import React from 'react';
import { Clock } from 'lucide-react';
import { BUSINESS_INFO, type Language, type TranslationBundle } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './LouSpaLogo';

interface OpeningHoursProps {
  lang: Language;
  t: TranslationBundle;
}

export function OpeningHours({ lang, t }: OpeningHoursProps) {
  const whatsappHref = buildWhatsAppUrl(lang);

  return (
    <section
      id="hours"
      className="scroll-mt-20 bg-[#E9E2D6]/60 py-24 md:py-32 border-b border-[#292923]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Summary */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 text-xs tracking-[0.2em] text-[#454C38] font-medium mb-4">
              <span>{t.hoursSection.eyebrow}</span>
              <span aria-hidden="true" className="text-[#B59A6A]">
                ·
              </span>
              <span className="text-[#B59A6A]">{t.hoursSection.openEveryDayLabel}</span>
            </div>

            <h2 className="font-editorial text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.12] text-[#292923] font-normal mb-6">
              {t.hoursSection.heading}
            </h2>

            <p className="text-base leading-[1.75] text-[#5E5B52] mb-9 max-w-md">
              {t.hoursSection.note}
            </p>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#454C38] hover:bg-[#363C2B] text-[#F8F6F0] px-7 py-3.5 rounded-full text-sm font-medium tracking-[0.02em] transition-colors duration-150 whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>{t.hoursSection.ctaLabel}</span>
            </a>
          </div>

          {/* Right Clean Timetable Ledger */}
          <div className="lg:col-span-7 bg-[#F8F6F0] border border-[#292923]/12 rounded-2xl p-7 sm:p-10">
            {/* Highlighted Summary Bar */}
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-6 mb-6 border-b border-[#292923]/15">
              <div>
                <p className="text-xs tracking-[0.16em] uppercase text-[#B59A6A] mb-1.5">
                  {t.hoursSection.openEveryDayLabel}
                </p>
                <p className="font-editorial text-2xl sm:text-3xl text-[#292923]">
                  {t.hoursSection.summaryDays}
                </p>
              </div>
              <div className="inline-flex items-center gap-2.5 text-[#454C38]">
                <Clock className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-editorial text-2xl sm:text-3xl tabular-nums text-[#292923]" dir="ltr">
                  {BUSINESS_INFO.hours.open} – {BUSINESS_INFO.hours.close}
                </span>
              </div>
            </div>

            {/* Clean Daily Schedule Rows */}
            <dl className="divide-y divide-[#292923]/8">
              {BUSINESS_INFO.hours.days.map((day) => (
                <div
                  key={day.key}
                  className="py-3.5 flex items-center justify-between gap-4 text-sm sm:text-[0.95rem]"
                >
                  <dt className="text-[#292923] font-medium">
                    {t.hoursSection.dayNames[day.key]}
                  </dt>
                  <dd className="text-[#5E5B52] tabular-nums" dir="ltr">
                    {day.open} – {day.close}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
