import React from 'react';
import { type Language, type TranslationBundle } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './LouSpaLogo';

interface FloatingWhatsAppProps {
  lang: Language;
  t: TranslationBundle;
}

export function FloatingWhatsApp({ lang, t }: FloatingWhatsAppProps) {
  const whatsappHref = buildWhatsAppUrl(lang);
  const positionClass = t.dir === 'rtl' ? 'left-5 sm:left-7' : 'right-5 sm:right-7';

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingWhatsapp.ariaLabel}
      className={`fixed bottom-5 sm:bottom-7 ${positionClass} z-40 inline-flex items-center gap-2.5 bg-[#454C38] hover:bg-[#363C2B] text-[#F8F6F0] h-12 px-5 rounded-full border border-[#F8F6F0]/20 shadow-md transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap`}
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="text-sm font-medium tracking-[0.02em]">
        {t.floatingWhatsapp.label}
      </span>
    </a>
  );
}
