import React from 'react';
import { BUSINESS_INFO, type Language, type TranslationBundle } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { LouSpaLogo, WhatsAppIcon } from './LouSpaLogo';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationBundle;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'AR' },
  { code: 'en', label: 'EN' },
];

export function Footer({ lang, onChangeLang, t }: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(lang);

  return (
    <footer className="bg-[#292923] text-[#F8F6F0] pt-16 pb-24 sm:pb-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#F8F6F0]/12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-flex items-center">
              <LouSpaLogo variant="light" />
            </a>
            <p className="text-sm leading-[1.75] text-[#E9E2D6]/75 max-w-xs">
              {t.footer.description}
            </p>
            <div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm text-[#F8F6F0] hover:text-[#B59A6A] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#B59A6A] shrink-0" />
                <span className="underline decoration-[#B59A6A]/60 underline-offset-4">
                  {t.footer.whatsappLinkLabel}
                </span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs tracking-[0.18em] uppercase text-[#B59A6A] mb-5">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-3 text-sm text-[#E9E2D6]/80">
              <li>
                <a href="#home" className="hover:text-[#F8F6F0] transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#F8F6F0] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#F8F6F0] transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#F8F6F0] transition-colors">
                  {t.footer.reviewLinkLabel}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F8F6F0] transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs tracking-[0.18em] uppercase text-[#B59A6A] mb-5">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-3 text-sm text-[#E9E2D6]/80">
              {t.servicesSection.items.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#service-${service.id}`}
                    className="hover:text-[#F8F6F0] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Opening Hours */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="font-sans text-xs tracking-[0.18em] uppercase text-[#B59A6A] mb-4">
                {t.footer.contactTitle}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#E9E2D6]/80">
                <li>{t.contact.addressValue}</li>
                <li>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    dir="ltr"
                    className="hover:text-[#F8F6F0] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="hover:text-[#F8F6F0] transition-colors"
                  >
                    {BUSINESS_INFO.websiteDisplay}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs tracking-[0.18em] uppercase text-[#B59A6A] mb-2">
                {t.footer.hoursTitle}
              </h3>
              <p className="text-sm text-[#E9E2D6]/80 tabular-nums">
                {t.footer.hoursSummary}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E9E2D6]/60">
          <p>{t.footer.copyright}</p>

          <div
            role="group"
            aria-label={t.nav.languageSwitcherLabel}
            className="flex items-center gap-2 tracking-[0.1em]"
          >
            {LANGUAGES.map((item, idx) => (
              <React.Fragment key={item.code}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#F8F6F0]/25">
                    ·
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  aria-pressed={lang === item.code}
                  className={`py-1 px-1 transition-colors cursor-pointer ${
                    lang === item.code
                      ? 'text-[#F8F6F0] font-medium'
                      : 'text-[#E9E2D6]/55 hover:text-[#F8F6F0]'
                  }`}
                >
                  {item.label}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
