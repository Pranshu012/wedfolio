'use client';

import React, { useId } from 'react';
import { CoupleMonogram } from '@/components/shared/CoupleMonogram';
import { assetUrl } from '@/lib/utils';

interface PalaceFooterSectionProps {
  coupleNames: string;
}

/**
 * Corner cusped Rajasthani arch silhouette rendered softly behind the floral garland
 * and hanging antique-gold lanterns to mirror traditional palace framing.
 */
function CornerCuspedArch({ side, uid }: { side: 'left' | 'right'; uid: string }) {
  const gradId = `arch-stroke-${side}-${uid}`;
  const washId = `arch-wash-${side}-${uid}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 220"
      className={`pointer-events-none absolute top-0 ${
        side === 'left' ? 'left-0' : 'right-0 -scale-x-100'
      } w-[140px] sm:w-[205px] md:w-[250px] lg:w-[280px] h-auto opacity-75 select-none`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C8922A" stopOpacity="0.65" />
          <stop offset="60%" stopColor="#C8922A" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#C8922A" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={washId} cx="0%" cy="0%" r="85%">
          <stop offset="0%" stopColor="#F0D4B2" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#F5E1C8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFF9F2" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft Warm Peach/Parchment Corner Wash */}
      <path
        d="M 0 0 L 230 0 C 202 8, 182 28, 174 50 C 150 56, 132 74, 128 98 C 102 106, 86 124, 84 148 C 52 154, 24 176, 0 205 Z"
        fill={`url(#${washId})`}
      />

      {/* Delicate Cusped Gold Arch Contour */}
      <path
        d="M 228 2 C 198 10, 180 28, 172 52 C 148 58, 130 76, 126 100 C 100 108, 84 126, 82 150 C 50 156, 22 178, 2 208"
        fill="none"
        stroke={`url(#${gradId})`}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * PalaceFooterSection — Soft Sunlit Alabaster Parchment Closing Section.
 * Mirrors the romantic palace wedding aesthetic with faded cusped corner arches,
 * translucent watercolor floral garlands, glowing antique-gold lanterns, laurel-framed
 * PS monogram crest, lotus divider, and repeating bottom scalloped arch border.
 */
export function PalaceFooterSection({ coupleNames }: PalaceFooterSectionProps) {
  const uid = useId().replace(/:/g, '');

  return (
    <footer className="relative overflow-hidden text-center border-t border-[#EADBC8] bg-gradient-to-b from-[#FFF9F2] via-[#FDF4E8] to-[#F9EBDC] text-[#3A2329]">
      {/* Subtle Side Hairlines Framing the Parchment Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-2 sm:left-4 w-px bg-gradient-to-b from-[#C8922A]/20 via-[#C8922A]/45 to-[#C8922A]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-2 sm:right-4 w-px bg-gradient-to-b from-[#C8922A]/20 via-[#C8922A]/45 to-[#C8922A]/20"
      />

      {/* Corner Cusped Rajasthani Ogee Arch Silhouettes */}
      <CornerCuspedArch side="left" uid={uid} />
      <CornerCuspedArch side="right" uid={uid} />

      {/* Top-Left Watercolor Botanical Garland & Hanging Gold Lanterns */}
      <img
        src={assetUrl('/themes/palace-garden/footer-corner-garland.png')}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-0 left-0 w-[132px] min-[390px]:w-[152px] sm:w-[215px] md:w-[260px] lg:w-[295px] h-auto opacity-80 mix-blend-multiply z-0"
      />

      {/* Top-Right Mirrored Watercolor Botanical Garland & Hanging Gold Lanterns */}
      <img
        src={assetUrl('/themes/palace-garden/footer-corner-garland.png')}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-0 right-0 -scale-x-100 w-[132px] min-[390px]:w-[152px] sm:w-[215px] md:w-[260px] lg:w-[295px] h-auto opacity-80 mix-blend-multiply z-0"
      />

      {/* Centered Editorial Closing Content */}
      <div className="relative z-10 max-w-lg mx-auto px-6 pt-16 sm:pt-14 pb-16 sm:pb-16 flex flex-col items-center">
        {/* Monogram Crest Framed in Antique Gold Ring with Delicate Laurel Sprigs */}
        <div className="relative flex items-center justify-center mb-5">
          {/* Left Gold Laurel Sprig */}
          <svg
            aria-hidden="true"
            viewBox="0 0 36 56"
            className="w-7 h-11 -mr-2.5 text-[#C8922A] opacity-85"
            fill="none"
          >
            <path
              d="M28 50 C14 42, 8 28, 12 10"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M19 43 C11 42, 7 37, 10 33 C14 35, 17 39, 19 43 Z"
              fill="currentColor"
              fillOpacity="0.7"
            />
            <path
              d="M14 33 C6 31, 4 25, 8 22 C11 24, 13 28, 14 33 Z"
              fill="currentColor"
              fillOpacity="0.7"
            />
            <path
              d="M12 22 C6 19, 6 13, 10 11 C12 14, 13 18, 12 22 Z"
              fill="currentColor"
              fillOpacity="0.7"
            />
            <path
              d="M12 12 C11 7, 14 4, 17 6 C17 9, 15 11, 12 12 Z"
              fill="currentColor"
              fillOpacity="0.65"
            />
          </svg>

          {/* Circular PS Monogram Ring */}
          <div className="w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full border border-[#C8922A]/80 bg-[#FFFDF9]/85 shadow-[0_6px_18px_rgba(200,146,42,0.12)] flex items-center justify-center p-2.5 backdrop-blur-xs">
            <CoupleMonogram
              tone="raspberry"
              decorative
              className="w-full h-full"
            />
          </div>

          {/* Right Mirrored Gold Laurel Sprig */}
          <svg
            aria-hidden="true"
            viewBox="0 0 36 56"
            className="w-7 h-11 -ml-2.5 -scale-x-100 text-[#C8922A] opacity-85"
            fill="none"
          >
            <path
              d="M28 50 C14 42, 8 28, 12 10"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M19 43 C11 42, 7 37, 10 33 C14 35, 17 39, 19 43 Z"
              fill="currentColor"
              fillOpacity="0.7"
            />
            <path
              d="M14 33 C6 31, 4 25, 8 22 C11 24, 13 28, 14 33 Z"
              fill="currentColor"
              fillOpacity="0.7"
            />
            <path
              d="M12 22 C6 19, 6 13, 10 11 C12 14, 13 18, 12 22 Z"
              fill="currentColor"
              fillOpacity="0.7"
            />
            <path
              d="M12 12 C11 7, 14 4, 17 6 C17 9, 15 11, 12 12 Z"
              fill="currentColor"
              fillOpacity="0.65"
            />
          </svg>
        </div>

        {/* Hairline-Flanked "WITH LOVE" Eyebrow */}
        <div className="flex flex-col items-center">
          <div className="flex items-center justify-center gap-3">
            <span aria-hidden="true" className="w-10 sm:w-14 h-px bg-[#C8922A]/60" />
            <span className="text-[#B88322] text-[11px] sm:text-xs font-serif uppercase tracking-[0.3em] font-semibold">
              With Love
            </span>
            <span aria-hidden="true" className="w-10 sm:w-14 h-px bg-[#C8922A]/60" />
          </div>
          <span aria-hidden="true" className="text-[#C8922A] text-[9px] mt-1 leading-none">
            ◆
          </span>
        </div>

        {/* Couple Names in Deep Royal Rani Crimson */}
        <h4 className="text-3xl sm:text-4xl font-serif font-bold text-[#8C1643] mt-2 tracking-tight">
          {coupleNames}
        </h4>

        {/* Blessing Subtitle in Warm Espresso Plum */}
        <p className="text-sm sm:text-base font-serif italic text-[#4F383F] mt-2 max-w-sm leading-relaxed">
          Your presence and blessings are truly cherished.
        </p>

        {/* Ornate Lotus & Gold Tapered Divider */}
        <div aria-hidden="true" className="flex items-center justify-center gap-3 my-5">
          <div className="w-14 sm:w-20 h-px bg-gradient-to-r from-transparent to-[#C8922A]/80" />
          <svg viewBox="0 0 36 22" className="w-8 h-5" fill="none">
            {/* Center Lotus Petals */}
            <path
              d="M18 3 C21 8, 21 15, 18 19 C15 15, 15 8, 18 3 Z"
              fill="#F5DEC4"
              stroke="#C8922A"
              strokeWidth="1.2"
            />
            <path
              d="M18 19 C13 17, 10 12, 11 7 C14 9, 16 14, 18 19 Z"
              fill="#F9E8D6"
              stroke="#C8922A"
              strokeWidth="1.1"
            />
            <path
              d="M18 19 C23 17, 26 12, 25 7 C22 9, 20 14, 18 19 Z"
              fill="#F9E8D6"
              stroke="#C8922A"
              strokeWidth="1.1"
            />
            <path
              d="M18 19 C11 19, 6 16, 5 12 C9 12, 14 15, 18 19 Z"
              fill="#FDF3EA"
              stroke="#B88322"
              strokeWidth="1"
            />
            <path
              d="M18 19 C25 19, 30 16, 31 12 C27 12, 22 15, 18 19 Z"
              fill="#FDF3EA"
              stroke="#B88322"
              strokeWidth="1"
            />
            <circle cx="18" cy="14" r="1.4" fill="#B82358" />
          </svg>
          <div className="w-14 sm:w-20 h-px bg-gradient-to-l from-transparent to-[#C8922A]/80" />
        </div>

        {/* Colophon */}
        <div className="text-[10px] sm:text-[11px] font-serif text-[#8C1643]/80 uppercase tracking-[0.28em] font-semibold">
          {coupleNames} &bull; Wedfolio
        </div>
      </div>

      {/* Bottom Repeating Ornamental Scalloped Lotus-Arch Border */}
      <div aria-hidden="true" className="relative z-10 w-full h-5 sm:h-6 overflow-hidden">
        <svg width="100%" height="100%" preserveAspectRatio="none">
          <defs>
            <pattern
              id={`footer-scallop-${uid}`}
              width="34"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              {/* Soft base hairline */}
              <line x1="0" y1="22.5" x2="34" y2="22.5" stroke="#C8922A" strokeOpacity="0.6" strokeWidth="1" />
              {/* Outer scalloped dome arch */}
              <path
                d="M 1 22 C 3 11, 10 5, 17 3 C 24 5, 31 11, 33 22 Z"
                fill="#FDF3EA"
                stroke="#C8922A"
                strokeOpacity="0.75"
                strokeWidth="1.1"
              />
              {/* Inner scalloped arch */}
              <path
                d="M 6 22 C 8 15, 12 10, 17 8.5 C 22 10, 26 15, 28 22"
                fill="#FFFDF9"
                stroke="#C8922A"
                strokeOpacity="0.55"
                strokeWidth="0.9"
              />
              {/* Tiny Royal Rani floral jewel inside each scallop */}
              <circle cx="17" cy="16.5" r="1.5" fill="#B82358" fillOpacity="0.75" />
              <circle cx="17" cy="5.5" r="0.9" fill="#C8922A" fillOpacity="0.75" />
              {/* Side interstitial gold dots */}
              <circle cx="0" cy="12" r="1" fill="#C8922A" fillOpacity="0.55" />
              <circle cx="34" cy="12" r="1" fill="#C8922A" fillOpacity="0.55" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#footer-scallop-${uid})`} />
        </svg>
      </div>
    </footer>
  );
}
