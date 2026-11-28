import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { type Language, type TranslationBundle } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { LouSpaLogo, WhatsAppIcon } from './LouSpaLogo';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationBundle;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'AR' },
  { code: 'en', label: 'EN' },
];

export function Header({ lang, onChangeLang, t }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#services', label: t.nav.services },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ];

  const whatsappHref = buildWhatsAppUrl(lang);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#F8F6F0]/95 backdrop-blur-md border-b border-[#292923]/10'
          : 'bg-[#F8F6F0]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          onClick={() => setMobileMenuOpen(false)}
          className="inline-flex items-center whitespace-nowrap shrink-0"
          aria-label="Lou Spa Hammam Massage"
        >
          <LouSpaLogo variant="dark" />
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-8 text-[0.9rem] text-[#292923]/80"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#292923] transition-colors duration-150 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:bg-[#B59A6A] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary Olive WhatsApp Action */}
        <div className="hidden lg:flex items-center gap-6 shrink-0">
          <div
            role="group"
            aria-label={t.nav.languageSwitcherLabel}
            className="flex items-center gap-1 text-xs tracking-[0.1em]"
          >
            {LANGUAGES.map((item, idx) => (
              <React.Fragment key={item.code}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#292923]/25 select-none">
                    /
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  aria-pressed={lang === item.code}
                  className={`px-1.5 py-1 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    lang === item.code
                      ? 'text-[#292923] font-semibold underline decoration-[#B59A6A] underline-offset-4'
                      : 'text-[#5E5B52] hover:text-[#292923]'
                  }`}
                >
                  {item.label}
                </button>
              </React.Fragment>
            ))}
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#454C38] hover:bg-[#363C2B] text-[#F8F6F0] px-5 py-2.5 rounded-full text-sm font-medium tracking-[0.02em] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>{t.nav.bookCta}</span>
          </a>
        </div>

        {/* Mobile Controls: Compact Language Switch + Hamburger */}
        <div className="flex lg:hidden items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.nav.languageSwitcherLabel}
            className="flex items-center gap-0.5 text-[11px] tracking-[0.08em]"
          >
            {LANGUAGES.map((item, idx) => (
              <React.Fragment key={item.code}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#292923]/25 select-none">
                    /
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  aria-pressed={lang === item.code}
                  className={`px-1.5 py-2 whitespace-nowrap shrink-0 transition-colors ${
                    lang === item.code
                      ? 'text-[#292923] font-semibold underline decoration-[#B59A6A] underline-offset-4'
                      : 'text-[#5E5B52]'
                  }`}
                >
                  {item.label}
                </button>
              </React.Fragment>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.menuCloseLabel : t.nav.menuOpenLabel}
            className="w-11 h-11 inline-flex items-center justify-center text-[#292923] hover:text-[#454C38] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F8F6F0] border-t border-[#292923]/10">
          <div className="max-w-7xl mx-auto px-5 py-6 flex flex-col gap-5">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#292923]/10">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3.5 text-lg font-editorial text-[#292923] hover:text-[#454C38] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2.5 bg-[#454C38] hover:bg-[#363C2B] text-[#F8F6F0] px-6 py-3.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>{t.hero.primaryCta}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
