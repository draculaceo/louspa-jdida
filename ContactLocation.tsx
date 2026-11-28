import React, { useMemo, useState } from 'react';
import { ExternalLink, Globe, MapPin, Navigation, Phone, Clock } from 'lucide-react';
import {
  BUSINESS_INFO,
  type Language,
  type ServiceId,
  type TranslationBundle,
} from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './LouSpaLogo';

interface ContactLocationProps {
  lang: Language;
  t: TranslationBundle;
}

const TIME_SLOTS = [
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
];

export function ContactLocation({ lang, t }: ContactLocationProps) {
  const [guestName, setGuestName] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState<ServiceId | ''>('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');

  const todayIso = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  const selectedServiceLabel = useMemo(() => {
    if (!selectedServiceId) return '';
    return (
      t.servicesSection.items.find((item) => item.id === selectedServiceId)
        ?.whatsappServiceName ?? ''
    );
  }, [selectedServiceId, t.servicesSection.items]);

  const directWhatsAppUrl = buildWhatsAppUrl(lang);
  const composedWhatsAppUrl = buildWhatsAppUrl(lang, {
    name: guestName,
    service: selectedServiceLabel,
    date: preferredDate,
    time: preferredTime,
  });

  const embedMapSrc = `https://maps.google.com/maps?q=Lou+Spa+Hammam+Massage,+251+Av+Chaibia+Talal,+El+Jadida&ll=${BUSINESS_INFO.coordinates.lat},${BUSINESS_INFO.coordinates.lng}&hl=${t.mapLang}&z=17&output=embed`;

  return (
    <section id="contact" className="scroll-mt-20 bg-[#F8F6F0] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14 md:mb-20">
          <p className="text-xs tracking-[0.2em] text-[#B59A6A] font-medium mb-4">
            {t.contact.eyebrow}
          </p>
          <h2 className="font-editorial text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.12] text-[#292923] font-normal mb-5">
            {t.contact.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#5E5B52] leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Main 2-column Contact Info + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-16">
          {/* Left Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#E9E2D6]/55 border border-[#292923]/10 rounded-2xl p-7 sm:p-10">
            <div>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#292923] font-normal mb-8">
                {BUSINESS_INFO.fullName}
              </h3>

              <dl className="space-y-6 text-sm sm:text-[0.95rem]">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-4 h-4 text-[#454C38] mt-1 shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs tracking-[0.14em] uppercase text-[#5E5B52] mb-1">
                      {t.contact.addressLabel}
                    </dt>
                    <dd className="text-[#292923] leading-relaxed">
                      {t.contact.addressValue}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-4 h-4 text-[#454C38] mt-1 shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs tracking-[0.14em] uppercase text-[#5E5B52] mb-1">
                      {t.contact.phoneLabel}
                    </dt>
                    <dd>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        dir="ltr"
                        className="text-[#292923] hover:text-[#454C38] transition-colors tabular-nums underline decoration-[#B59A6A]/60 underline-offset-4"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-4 h-4 text-[#454C38] mt-1 shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs tracking-[0.14em] uppercase text-[#5E5B52] mb-1">
                      {t.contact.hoursLabel}
                    </dt>
                    <dd className="text-[#292923] tabular-nums">{t.contact.hoursValue}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Globe
                    className="w-4 h-4 text-[#454C38] mt-1 shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs tracking-[0.14em] uppercase text-[#5E5B52] mb-1">
                      {t.contact.websiteLabel}
                    </dt>
                    <dd>
                      <a
                        href={BUSINESS_INFO.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir="ltr"
                        className="text-[#292923] hover:text-[#454C38] transition-colors"
                      >
                        {BUSINESS_INFO.websiteDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 pt-8 border-t border-[#292923]/12 flex flex-col gap-3">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#454C38] hover:bg-[#363C2B] text-[#F8F6F0] px-6 py-3.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{t.contact.whatsappBtn}</span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-[#292923]/25 hover:border-[#292923] text-[#292923] px-4 py-3 rounded-full text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{t.contact.callBtn}</span>
                </a>

                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#292923]/25 hover:border-[#292923] text-[#292923] px-4 py-3 rounded-full text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span>{t.contact.directionsBtn}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Map Embed Column */}
          <div className="lg:col-span-7 flex flex-col border border-[#292923]/12 rounded-2xl overflow-hidden bg-[#E9E2D6]/40">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[460px] w-full">
              <iframe
                title={t.contact.mapTitle}
                src={embedMapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] lg:min-h-[460px] border-0 grayscale-[20%] contrast-[96%]"
                allowFullScreen
              />
            </div>

            <div className="px-5 py-3.5 bg-[#F8F6F0] border-t border-[#292923]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5E5B52]">
              <span>{t.contact.addressValue}</span>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#454C38] hover:text-[#292923] font-medium transition-colors whitespace-nowrap"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Minimalist WhatsApp Message Composer (Zero-database direct prefill) */}
        <div className="border-t border-[#292923]/15 pt-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-4">
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#292923] font-normal mb-3">
                {t.contact.composer.heading}
              </h3>
              <p className="text-sm leading-relaxed text-[#5E5B52]">
                {t.contact.composer.subtitle}
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs tracking-[0.12em] uppercase text-[#5E5B52] mb-2"
                  >
                    {t.contact.composer.nameLabel}
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={t.contact.composer.namePlaceholder}
                    className="w-full h-11 px-3.5 bg-transparent border border-[#292923]/22 rounded-xl text-sm text-[#292923] placeholder:text-[#5E5B52]/60 focus:border-[#454C38] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs tracking-[0.12em] uppercase text-[#5E5B52] mb-2"
                  >
                    {t.contact.composer.serviceLabel}
                  </label>
                  <select
                    id="booking-service"
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value as ServiceId | '')}
                    className="w-full h-11 px-3 bg-[#F8F6F0] border border-[#292923]/22 rounded-xl text-sm text-[#292923] focus:border-[#454C38] transition-colors"
                  >
                    <option value="">{t.contact.composer.servicePlaceholder}</option>
                    {t.servicesSection.items.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs tracking-[0.12em] uppercase text-[#5E5B52] mb-2"
                  >
                    {t.contact.composer.dateLabel}
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayIso}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full h-11 px-3 bg-transparent border border-[#292923]/22 rounded-xl text-sm text-[#292923] tabular-nums focus:border-[#454C38] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-xs tracking-[0.12em] uppercase text-[#5E5B52] mb-2"
                  >
                    {t.contact.composer.timeLabel}
                  </label>
                  <select
                    id="booking-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full h-11 px-3 bg-[#F8F6F0] border border-[#292923]/22 rounded-xl text-sm text-[#292923] tabular-nums focus:border-[#454C38] transition-colors"
                  >
                    <option value="">{t.contact.composer.timePlaceholder}</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <a
                href={composedWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#454C38] hover:bg-[#363C2B] text-[#F8F6F0] px-7 py-3.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{t.contact.composer.submitBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
