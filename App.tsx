import React, { useEffect, useState } from 'react';
import { TRANSLATIONS, type Language } from './config/siteConfig';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { WhyVisitUs } from './components/WhyVisitUs';
import { OpeningHours } from './components/OpeningHours';
import { GoogleReviewSection } from './components/GoogleReviewSection';
import { ContactLocation } from './components/ContactLocation';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const DOCUMENT_TITLES: Record<Language, string> = {
  fr: 'Lou Spa — Hammam & Massage à El Jadida, Maroc',
  ar: 'لو سبا — حمام ومساج في الجديدة، المغرب',
  en: 'Lou Spa — Hammam & Massage in El Jadida, Morocco',
};

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.documentElement.dir = t.dir;
    document.title = DOCUMENT_TITLES[lang];

    const setMeta = (selector: string, content: string) => {
      document.querySelector(selector)?.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', t.metaDescription);
    setMeta('meta[property="og:title"]', DOCUMENT_TITLES[lang]);
    setMeta('meta[property="og:description"]', t.metaDescription);
    setMeta('meta[name="twitter:title"]', DOCUMENT_TITLES[lang]);
    setMeta('meta[name="twitter:description"]', t.metaDescription);
  }, [lang, t.dir, t.htmlLang, t.metaDescription]);

  return (
    <div dir={t.dir} className="min-h-screen bg-[#F8F6F0] text-[#292923] flex flex-col">
      <Header lang={lang} onChangeLang={setLang} t={t} />

      <main className="flex-1">
        <Hero lang={lang} t={t} />
        <Services lang={lang} t={t} />
        <About lang={lang} t={t} />
        <WhyVisitUs t={t} />
        <OpeningHours lang={lang} t={t} />
        <GoogleReviewSection lang={lang} t={t} />
        <ContactLocation lang={lang} t={t} />
      </main>

      <Footer lang={lang} onChangeLang={setLang} t={t} />
      <FloatingWhatsApp lang={lang} t={t} />
    </div>
  );
}
