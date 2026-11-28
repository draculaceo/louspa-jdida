import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Star } from 'lucide-react';
import { BUSINESS_INFO, type Language, type TranslationBundle } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './LouSpaLogo';

interface GoogleReviewSectionProps {
  lang: Language;
  t: TranslationBundle;
}

export function GoogleReviewSection({ lang, t }: GoogleReviewSectionProps) {
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [draftNote, setDraftNote] = useState('');
  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const displayedRating = hoverRating ?? rating;
  const activeRatingText =
    t.googleReview.ratingLabels[displayedRating - 1] ?? t.googleReview.ratingLabels[4];

  const copyDraftToClipboard = async () => {
    const trimmed = draftNote.trim();
    if (!trimmed) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(trimmed);
      } else {
        const helper = document.createElement('textarea');
        helper.value = trimmed;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }

      setCopied(true);
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard access denied; link navigation still works normally.
    }
  };

  const handleOpenGoogleReview = () => {
    if (draftNote.trim()) {
      void copyDraftToClipboard();
    }
  };

  const whatsappHref = buildWhatsAppUrl(lang);

  return (
    <section
      id="reviews"
      className="scroll-mt-20 bg-[#F8F6F0] py-24 md:py-32 border-b border-[#292923]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Invitation */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.2em] text-[#B59A6A] font-medium mb-4">
              {t.googleReview.eyebrow}
            </p>

            <h2 className="font-editorial text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.12] text-[#292923] font-normal mb-6">
              {t.googleReview.heading}
            </h2>

            <p className="text-base leading-[1.8] text-[#5E5B52] mb-9 max-w-md">
              {t.googleReview.description}
            </p>

            <div className="flex flex-col items-start gap-5">
              <a
                href={BUSINESS_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#454C38] hover:bg-[#363C2B] text-[#F8F6F0] px-7 py-3.5 rounded-full text-sm font-medium tracking-[0.02em] transition-colors duration-150 whitespace-nowrap"
              >
                <Star className="w-4 h-4 fill-[#B59A6A] text-[#B59A6A] shrink-0" aria-hidden="true" />
                <span>{t.googleReview.primaryCta}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" aria-hidden="true" />
              </a>

              <div className="pt-5 border-t border-[#292923]/12 w-full max-w-sm">
                <p className="text-xs text-[#5E5B52] mb-2">
                  {t.googleReview.privateFeedbackLabel}
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#454C38] hover:text-[#292923] font-medium transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span className="underline decoration-[#B59A6A] underline-offset-4">
                    {t.googleReview.privateFeedbackCta}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Minimalist Review Draft Panel */}
          <div className="lg:col-span-7 bg-[#E9E2D6]/45 border border-[#292923]/12 rounded-2xl p-7 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#292923]/12">
              <div>
                <h3 className="font-editorial text-2xl text-[#292923] font-normal">
                  {t.googleReview.draftHeading}
                </h3>
                <p className="text-xs text-[#5E5B52] mt-1">{BUSINESS_INFO.fullName}</p>
              </div>

              {/* Clean interactive 5-star selector */}
              <div className="flex flex-col sm:items-end gap-1.5">
                <div
                  role="radiogroup"
                  aria-label={t.googleReview.ratingLabel}
                  className="inline-flex items-center gap-1"
                  onMouseLeave={() => setHoverRating(null)}
                >
                  {[1, 2, 3, 4, 5].map((starValue) => {
                    const isFilled = starValue <= displayedRating;
                    return (
                      <button
                        key={starValue}
                        type="button"
                        role="radio"
                        aria-checked={rating === starValue}
                        aria-label={`${starValue} / 5 — ${t.googleReview.ratingLabels[starValue - 1]}`}
                        onClick={() => setRating(starValue)}
                        onMouseEnter={() => setHoverRating(starValue)}
                        className="p-1.5 cursor-pointer transition-transform duration-150 hover:scale-110"
                      >
                        <Star
                          className={`w-5 h-5 transition-colors duration-150 ${
                            isFilled
                              ? 'fill-[#B59A6A] text-[#B59A6A]'
                              : 'fill-transparent text-[#292923]/25'
                          }`}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs text-[#5E5B52] tabular-nums">
                  {displayedRating}/5 · {activeRatingText}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <label
                htmlFor="google-review-draft"
                className="block text-xs tracking-[0.14em] uppercase text-[#5E5B52] mb-2.5"
              >
                {t.googleReview.commentLabel}
              </label>
              <textarea
                id="google-review-draft"
                rows={4}
                value={draftNote}
                onChange={(e) => {
                  setDraftNote(e.target.value);
                  if (copied) setCopied(false);
                }}
                placeholder={t.googleReview.commentPlaceholder}
                className="w-full p-4 bg-[#F8F6F0] border border-[#292923]/18 rounded-xl text-sm leading-relaxed text-[#292923] placeholder:text-[#5E5B52]/60 focus:border-[#454C38] focus-visible:outline-2 focus-visible:outline-[#454C38] transition-colors resize-y"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
              <a
                href={BUSINESS_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleOpenGoogleReview}
                className="inline-flex items-center justify-center gap-2.5 bg-[#454C38] hover:bg-[#363C2B] text-[#F8F6F0] px-6 py-3.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap"
              >
                <span>{t.googleReview.openGoogleBtn}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              {draftNote.trim().length > 0 && (
                <button
                  type="button"
                  onClick={copyDraftToClipboard}
                  className="inline-flex items-center justify-center gap-2 border border-[#292923]/25 hover:border-[#292923] text-[#292923] px-5 py-3.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#454C38] shrink-0" aria-hidden="true" />
                      <span>{t.googleReview.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.googleReview.copyBtn}</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <p className="text-xs leading-relaxed text-[#5E5B52]">
              {t.googleReview.helperNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
