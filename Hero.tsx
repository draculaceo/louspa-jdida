import React from 'react';
import { ArrowDown } from 'lucide-react';
import { type Language, type TranslationBundle } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './LouSpaLogo';

interface HeroProps {
  lang: Language;
  t: TranslationBundle;
}

export function Hero({ lang, t }: HeroProps) {
  const whatsappHref = buildWhatsAppUrl(lang);

  return (
    <section
      id="home"
      className="scroll-mt-20 relative min-h-[82svh] lg:min-h-[86svh] flex flex-col items-center justify-center overflow-hidden bg-[#F8F6F0] border-b border-[#292923]/10"
    >
      <div className="relative z-10 max-w-4xl mx-auto w-full px-5 sm:px-8 pt-20 pb-28 md:py-28 flex flex-col items-center justify-center text-center">
        {/* Unboxed clean introductory kicker */}
        <p className="text-[0.75rem] sm:text-[0.8rem] tracking-[0.22em] text-[#B59A6A] mb-6 font-medium">
          {t.hero.eyebrow}
        </p>

        <h1 className="font-editorial text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[1.08] font-normal text-[#292923] tracking-[-0.01em] mb-7 max-w-3xl mx-auto">
          {t.hero.heading}
        </h1>

        <p className="text-base sm:text-lg leading-relaxed text-[#5E5B52] max-w-xl mx-auto mb-10 font-light">
          {t.hero.description}
        </p>

        <div className="flex flex-col items-center justify-center gap-4 w-full">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 min-w-[260px] bg-[#454C38] hover:bg-[#363C2B] text-[#F8F6F0] px-8 py-4 rounded-full text-sm font-medium tracking-[0.03em] transition-colors duration-150 whitespace-nowrap shrink-0 border border-[#454C38]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>{t.hero.primaryCta}</span>
          </a>

          <a
            href="#services"
            className="inline-flex items-center justify-center gap-2 min-w-[260px] border border-[#292923]/30 hover:border-[#292923] hover:bg-[#292923]/5 text-[#292923] px-8 py-4 rounded-full text-sm font-medium tracking-[0.03em] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>{t.hero.secondaryCta}</span>
          </a>
        </div>
      </div>

      {/* Subtle architectural scroll indicator */}
      <a
        href="#services"
        aria-label={t.hero.scrollLabel}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-2 text-[#5E5B52] hover:text-[#292923] transition-colors"
      >
        <span className="text-[11px] tracking-[0.2em] uppercase">{t.hero.scrollLabel}</span>
        <span className="w-px h-7 bg-[#B59A6A]/80 block" aria-hidden="true" />
        <ArrowDown className="w-3.5 h-3.5 text-[#B59A6A]" aria-hidden="true" />
      </a>
    </section>
  );
}
