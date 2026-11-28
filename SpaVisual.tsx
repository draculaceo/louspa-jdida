import React, { useEffect, useState } from 'react';

export type SpaVisualVariant = 'hero' | 'hammam' | 'massage' | 'spa' | 'about';

interface SpaVisualProps {
  src?: string;
  alt: string;
  variant: SpaVisualVariant;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

/**
 * Resilient luxury architectural image component.
 * Renders the provided photography when available and falls back seamlessly
 * to custom-crafted Moroccan architectural artwork matching Lou Spa's palette.
 */
export function SpaVisual({
  src,
  alt,
  variant,
  className = '',
  imgClassName = '',
  priority = false,
}: SpaVisualProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  const showImage = Boolean(src) && !failed;

  return (
    <div className={`relative overflow-hidden bg-[#E9E2D6] ${className}`}>
      {/* Bespoke architectural fallback always mounted underneath for zero flash & zero broken frames */}
      <ArchitecturalArtwork variant={variant} />

      {showImage && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}

function ArchitecturalArtwork({ variant }: { variant: SpaVisualVariant }) {
  if (variant === 'hero') {
    return (
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroTadelakt" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B3A32" />
            <stop offset="48%" stopColor="#4B473B" />
            <stop offset="100%" stopColor="#2B2C24" />
          </linearGradient>
          <radialGradient id="heroSunlight" cx="72%" cy="28%" r="58%">
            <stop offset="0%" stopColor="#D6C7AE" stopOpacity="0.48" />
            <stop offset="45%" stopColor="#B59A6A" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#292923" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="heroPool" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3C4233" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#262920" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="archInterior" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#C9BA9F" stopOpacity="0.34" />
            <stop offset="60%" stopColor="#6D6656" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2B2922" stopOpacity="0.48" />
          </linearGradient>
        </defs>

        <rect width="1600" height="900" fill="url(#heroTadelakt)" />
        <rect width="1600" height="900" fill="url(#heroSunlight)" />

        {/* Architectural depth columns */}
        <rect x="860" y="0" width="600" height="900" fill="#2F2E27" fillOpacity="0.35" />

        {/* Monumental Moroccan arch on the right half */}
        <path
          d="M930 760 V360 C930 205 1055 110 1190 110 C1325 110 1450 205 1450 360 V760 Z"
          fill="url(#archInterior)"
        />
        <path
          d="M962 760 V365 C962 228 1070 142 1190 142 C1310 142 1418 228 1418 365 V760"
          fill="none"
          stroke="#E9E2D6"
          strokeOpacity="0.22"
          strokeWidth="1.5"
        />
        {/* Inner sunlit alcove */}
        <path
          d="M1040 760 V410 C1040 310 1108 242 1190 242 C1272 242 1340 310 1340 410 V760 Z"
          fill="#E9E2D6"
          fillOpacity="0.12"
        />

        {/* Soft diagonal sunbeams */}
        <polygon points="1090,0 1330,0 1120,900 840,900" fill="#F8F6F0" fillOpacity="0.06" />
        <polygon points="1240,0 1410,0 1240,900 1080,900" fill="#F8F6F0" fillOpacity="0.04" />

        {/* Still travertine reflection pool along bottom */}
        <rect x="0" y="720" width="1600" height="180" fill="url(#heroPool)" />
        <line x1="0" y1="720" x2="1600" y2="720" stroke="#B59A6A" strokeOpacity="0.35" strokeWidth="1" />
        <line x1="940" y1="765" x2="1440" y2="765" stroke="#E9E2D6" strokeOpacity="0.14" strokeWidth="1" />
        <line x1="1010" y1="805" x2="1370" y2="805" stroke="#E9E2D6" strokeOpacity="0.1" strokeWidth="1" />

        {/* Minimal sandstone vessel & olive silhouette */}
        <path
          d="M1165 720 C1155 685 1152 652 1168 630 L1178 616 H1202 L1212 630 C1228 652 1225 685 1215 720 Z"
          fill="#B59A6A"
          fillOpacity="0.38"
        />
        <path
          d="M1190 616 C1185 572 1168 532 1138 504 M1190 616 C1198 565 1222 528 1255 498 M1190 616 C1192 560 1196 518 1205 478"
          stroke="#D7CCB8"
          strokeOpacity="0.4"
          strokeWidth="1.6"
          fill="none"
        />
        <ellipse cx="1158" cy="534" rx="11" ry="4" transform="rotate(-35 1158 534)" fill="#8B937A" fillOpacity="0.55" />
        <ellipse cx="1234" cy="522" rx="11" ry="4" transform="rotate(32 1234 522)" fill="#8B937A" fillOpacity="0.55" />
        <ellipse cx="1206" cy="500" rx="10" ry="3.8" transform="rotate(-12 1206 500)" fill="#8B937A" fillOpacity="0.5" />
      </svg>
    );
  }

  if (variant === 'hammam') {
    return (
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hammamWall" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#DDD3C2" />
            <stop offset="55%" stopColor="#CFC3AE" />
            <stop offset="100%" stopColor="#B8A990" />
          </linearGradient>
          <radialGradient id="hammamSteam" cx="50%" cy="32%" r="55%">
            <stop offset="0%" stopColor="#F8F6F0" stopOpacity="0.72" />
            <stop offset="65%" stopColor="#F8F6F0" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F8F6F0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="600" fill="url(#hammamWall)" />
        {/* Warm travertine niche arch */}
        <path
          d="M170 600 V250 C170 120 272 58 400 58 C528 58 630 120 630 250 V600 Z"
          fill="#EAE3D6"
          fillOpacity="0.78"
        />
        <path
          d="M196 600 V255 C196 142 288 86 400 86 C512 86 604 142 604 255 V600"
          fill="none"
          stroke="#B59A6A"
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        {/* Soft skylight steam glow */}
        <rect width="800" height="600" fill="url(#hammamSteam)" />
        {/* Carved marble kurna basin */}
        <path
          d="M270 368 H530 C522 442 468 486 400 486 C332 486 278 442 270 368 Z"
          fill="#F5F1E8"
          stroke="#B59A6A"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <ellipse cx="400" cy="368" rx="130" ry="18" fill="#E3DACB" />
        {/* Minimal brass spout & water stream */}
        <rect x="394" y="252" width="12" height="32" rx="4" fill="#B59A6A" />
        <line x1="400" y1="284" x2="400" y2="368" stroke="#F8F6F0" strokeWidth="2" strokeOpacity="0.7" />
        {/* Brass hammam tassa bowl on stone bench */}
        <rect x="0" y="492" width="800" height="108" fill="#C7BBA6" />
        <path d="M510 492 C516 518 540 532 568 532 C596 532 620 518 626 492 Z" fill="#B59A6A" />
        <ellipse cx="568" cy="492" rx="58" ry="8" fill="#CBB386" />
      </svg>
    );
  }

  if (variant === 'massage') {
    return (
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="massageWall" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ECE6DA" />
            <stop offset="100%" stopColor="#D6CBB8" />
          </linearGradient>
          <linearGradient id="linenLight" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#F8F6F0" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#F8F6F0" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#massageWall)" />
        {/* Sheer linen daylight panel */}
        <rect x="0" y="0" width="290" height="600" fill="url(#linenLight)" />
        <line x1="290" y1="0" x2="290" y2="600" stroke="#292923" strokeOpacity="0.08" strokeWidth="1" />
        {/* Warm lime plaster horizon */}
        <rect x="0" y="420" width="800" height="180" fill="#CFC4B0" />
        {/* Minimal oak & ivory linen massage table */}
        <rect x="115" y="340" width="440" height="86" fill="#F8F6F0" />
        <rect x="115" y="410" width="440" height="16" fill="#B59A6A" fillOpacity="0.45" />
        <rect x="148" y="426" width="14" height="106" fill="#5D5648" />
        <rect x="506" y="426" width="14" height="106" fill="#5D5648" />
        {/* Folded linen bolster */}
        <rect x="150" y="314" width="110" height="26" rx="13" fill="#E9E2D6" />
        {/* Travertine plinth + amber argan oil vessel */}
        <rect x="598" y="365" width="118" height="167" fill="#E4DCCE" />
        <rect x="642" y="316" width="30" height="49" rx="4" fill="#8D6E45" />
        <rect x="651" y="302" width="12" height="14" fill="#454C38" />
        {/* Minimal botanical olive branch shadow */}
        <path
          d="M656 120 C622 178 588 214 544 248"
          stroke="#454C38"
          strokeOpacity="0.34"
          strokeWidth="1.5"
          fill="none"
        />
        <ellipse cx="604" cy="192" rx="14" ry="5" transform="rotate(-35 604 192)" fill="#454C38" fillOpacity="0.32" />
        <ellipse cx="576" cy="222" rx="13" ry="4.5" transform="rotate(-15 576 222)" fill="#454C38" fillOpacity="0.28" />
      </svg>
    );
  }

  if (variant === 'spa') {
    return (
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="spaWall" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0%" stopColor="#E7E0D3" />
            <stop offset="100%" stopColor="#C9BEA9" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#spaWall)" />
        {/* Two recessed serene architectural arches */}
        <path
          d="M84 440 V215 C84 142 142 92 214 92 C286 92 344 142 344 215 V440 Z"
          fill="#F4F0E6"
          fillOpacity="0.65"
        />
        <path
          d="M456 440 V215 C456 142 514 92 586 92 C658 92 716 142 716 215 V440 Z"
          fill="#F4F0E6"
          fillOpacity="0.65"
        />
        {/* Built-in tadelakt relaxation banquette */}
        <rect x="0" y="420" width="800" height="180" fill="#DED5C5" />
        <rect x="64" y="382" width="672" height="44" fill="#F8F6F0" />
        {/* Minimalist travertine tea plinth */}
        <rect x="292" y="446" width="216" height="96" fill="#C4B8A3" />
        <rect x="292" y="446" width="216" height="12" fill="#EAE3D5" />
        {/* Clay vessel & two quiet ceramic tea cups */}
        <path d="M368 446 C364 422 374 402 394 402 C414 402 424 422 420 446 Z" fill="#454C38" />
        <rect x="438" y="428" width="18" height="18" rx="2" fill="#B59A6A" />
        <rect x="464" y="428" width="18" height="18" rx="2" fill="#B59A6A" fillOpacity="0.72" />
      </svg>
    );
  }

  // About vertical architectural portrait (3:4)
  return (
    <svg
      viewBox="0 0 600 800"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full block"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="aboutWall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DDD4C4" />
          <stop offset="100%" stopColor="#BEB19B" />
        </linearGradient>
        <linearGradient id="aboutBeam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8F6F0" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#F8F6F0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="600" height="800" fill="url(#aboutWall)" />
      {/* Tall graceful courtyard arch */}
      <path
        d="M95 800 V310 C95 162 188 85 300 85 C412 85 505 162 505 310 V800 Z"
        fill="#F4F0E7"
        fillOpacity="0.82"
      />
      <path
        d="M122 800 V315 C122 184 202 114 300 114 C398 114 478 184 478 315 V800"
        fill="none"
        stroke="#B59A6A"
        strokeOpacity="0.42"
        strokeWidth="1.25"
      />
      {/* Diagonal sunbeam across plaster */}
      <polygon points="150,85 385,85 520,800 220,800" fill="url(#aboutBeam)" />
      {/* Limestone plinth & sandstone amphora with olive branches */}
      <rect x="0" y="648" width="600" height="152" fill="#CFC4B0" />
      <path
        d="M258 648 C240 594 242 544 268 512 L280 492 H320 L332 512 C358 544 360 594 342 648 Z"
        fill="#B59A6A"
        fillOpacity="0.68"
      />
      <path
        d="M300 492 C292 426 266 376 226 336 M300 492 C314 422 346 374 392 332 M300 492 C302 414 312 356 322 302"
        stroke="#454C38"
        strokeOpacity="0.72"
        strokeWidth="2"
        fill="none"
      />
      <ellipse cx="256" cy="378" rx="14" ry="5" transform="rotate(-38 256 378)" fill="#454C38" fillOpacity="0.75" />
      <ellipse cx="352" cy="372" rx="15" ry="5" transform="rotate(34 352 372)" fill="#454C38" fillOpacity="0.75" />
      <ellipse cx="318" cy="336" rx="13" ry="4.5" transform="rotate(-14 318 336)" fill="#454C38" fillOpacity="0.68" />
      <ellipse cx="282" cy="422" rx="12" ry="4.5" transform="rotate(-25 282 422)" fill="#454C38" fillOpacity="0.65" />
    </svg>
  );
}
