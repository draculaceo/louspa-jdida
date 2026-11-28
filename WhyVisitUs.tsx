import React from 'react';
import { Droplets, MapPin, MessageCircle, Wind } from 'lucide-react';
import { type TranslationBundle } from '../config/siteConfig';

interface WhyVisitUsProps {
  t: TranslationBundle;
}

const ICONS = [Wind, Droplets, MapPin, MessageCircle];

export function WhyVisitUs({ t }: WhyVisitUsProps) {
  return (
    <section className="bg-[#F8F6F0] py-24 md:py-32 border-b border-[#292923]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14 md:mb-20">
          <p className="text-xs tracking-[0.2em] text-[#B59A6A] font-medium mb-4">
            {t.whyVisit.eyebrow}
          </p>
          <h2 className="font-editorial text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.15] text-[#292923] font-normal">
            {t.whyVisit.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {t.whyVisit.items.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.number}
                className="pt-7 border-t border-[#292923]/15 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-editorial text-xl text-[#B59A6A] tabular-nums">
                      {item.number}
                    </span>
                    <Icon
                      className="w-5 h-5 text-[#454C38]"
                      strokeWidth={1.35}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-editorial text-[1.45rem] leading-[1.28] text-[#292923] font-normal mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.75] text-[#5E5B52]">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
