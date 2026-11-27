import React from 'react';

interface LouSpaLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Minimal architectural arch & olive-drop monogram paired with the single-line Lou Spa wordmark.
 */
export function LouSpaLogo({ variant = 'dark', className = '' }: LouSpaLogoProps) {
  const strokeColor = variant === 'light' ? '#F8F6F0' : '#454C38';
  const textColor = variant === 'light' ? 'text-[#F8F6F0]' : 'text-[#292923]';

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimal Moroccan architectural arch */}
        <path
          d="M7 27V15C7 10.0294 11.0294 6 16 6C20.9706 6 25 10.0294 25 15V27"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <path d="M5 27H27" stroke={strokeColor} strokeWidth="1.5" />
        {/* Muted gold sanctuary point */}
        <path
          d="M16 12.2C17.4 14.3 18.2 15.8 18.2 17.2C18.2 18.5 17.2 19.5 16 19.5C14.8 19.5 13.8 18.5 13.8 17.2C13.8 15.8 14.6 14.3 16 12.2Z"
          fill="#B59A6A"
        />
      </svg>
      <span
        className={`font-editorial text-[1.45rem] font-medium tracking-[0.04em] leading-none ${textColor}`}
      >
        Lou Spa
      </span>
    </span>
  );
}

export function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}
