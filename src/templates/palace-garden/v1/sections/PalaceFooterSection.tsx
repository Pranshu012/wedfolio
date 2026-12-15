'use client';

import React from 'react';
import { CoupleMonogram } from '@/components/shared/CoupleMonogram';
import { BurgundyJacquardBackdrop, PalaceEdgeArches } from '../components/RoyalArchMotifs';

interface PalaceFooterSectionProps {
  coupleNames: string;
}

/**
 * PalaceFooterSection — Full-Width Royal Deep Burgundy Closing Section.
 * Features woven jacquard texture, subtle antique-gold palace arch line art,
 * PS monogram crest framed in gold, "WITH LOVE" uppercase Cinzel label,
 * Champagne-Ivory couple names, delicate ornamental divider, and spacious balance.
 */
export function PalaceFooterSection({ coupleNames }: PalaceFooterSectionProps) {
  return (
    <footer className="relative overflow-hidden text-center bg-gradient-to-b from-[#54172C] via-[#461124] to-[#390C1C] text-[#FFF6E9] border-t border-[#C5A052]/50 py-14 sm:py-16 px-4">
      <BurgundyJacquardBackdrop opacity={0.85} />
      <PalaceEdgeArches strokeColor="#C5A052" opacity={0.28} />

      {/* Subtle Top Gold Architectural Trim Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 inset-x-8 sm:inset-x-16 h-px bg-gradient-to-r from-transparent via-[#C5A052]/45 to-transparent"
      />

      <div className="relative z-10 max-w-md mx-auto flex flex-col items-center">
        {/* PS Couple Monogram inside Delicate Circular Antique-Gold Ring */}
        <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full border border-[#C5A052]/80 bg-[#3B0C1C]/75 shadow-[0_8px_24px_rgba(18,3,9,0.42)] flex items-center justify-center p-2.5 mb-4">
          <CoupleMonogram
            tone="gold"
            decorative
            className="w-full h-full"
          />
        </div>

        {/* Small Uppercase Label: WITH LOVE */}
        <span className="font-cinzel text-[10px] sm:text-[11px] uppercase tracking-[0.32em] font-semibold text-[#E8D4A4]">
          With Love
        </span>

        {/* Large Champagne-Ivory Couple Names */}
        <h4 className="font-cormorant text-3xl sm:text-4xl font-bold text-[#FFF6E9] mt-2 tracking-wide">
          {coupleNames}
        </h4>

        {/* Delicate Gold Ornamental Divider */}
        <div aria-hidden="true" className="flex items-center justify-center gap-3 my-4 w-48">
          <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#C5A052]/75" />
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#C5A052]" fill="none">
            <path d="M12 2 L14.2 9.8 L22 12 L14.2 14.2 L12 22 L9.8 14.2 L2 12 L9.8 9.8 Z" fill="currentColor" fillOpacity="0.85" />
          </svg>
          <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#C5A052]/75" />
        </div>

        {/* Closing Line */}
        <p className="font-cormorant italic text-base sm:text-lg text-[#E8D4A4]/90 max-w-sm leading-relaxed">
          A beautiful beginning, made brighter with you.
        </p>

        <div className="font-montserrat text-[9.5px] text-[#C5A052]/80 uppercase tracking-[0.26em] mt-6">
          {coupleNames} &bull; Wedfolio
        </div>
      </div>
    </footer>
  );
}
