'use client';

import React from 'react';
import { PalaceFooterIllustration } from '../components/PalaceFooterIllustration';
import { CoupleMonogram } from '@/components/shared/CoupleMonogram';

interface PalaceFooterSectionProps {
  coupleNames: string;
}

export function PalaceFooterSection({ coupleNames }: PalaceFooterSectionProps) {
  return (
    <footer className="relative text-center border-t border-[#E8D8C8] bg-[#FFF4E8]">
      {/* Upper Illustration Area Blends Seamlessly Into Warm Ivory */}
      <div className="pt-8 pb-2 px-4">
        <div className="max-w-lg mx-auto">
          <PalaceFooterIllustration />
        </div>
      </div>

      {/* Contrasting Deep Teal Closing Band */}
      <div className="bg-[#145E5B] text-[#FFF4E8] border-t border-[#E8AC36]/45 pt-12 pb-14 px-4">
        <div className="max-w-md mx-auto flex flex-col items-center relative z-10">
          {/* Custom Couple Monogram Crest in Warm Ivory Framed by Marigold */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#E8AC36]/75 bg-[#0F4A48] shadow-sm flex items-center justify-center p-2.5 mb-4">
            <CoupleMonogram
              tone="ivory"
              decorative
              className="w-full h-full"
            />
          </div>

          <span className="text-[#E8AC36] text-xs font-serif uppercase tracking-[0.28em] font-semibold">
            With Love
          </span>
          <h4 className="text-2xl sm:text-3xl font-serif font-bold text-[#FFFBF5] mt-2">
            {coupleNames}
          </h4>
          <p className="text-sm font-serif italic text-[#FFF4E8]/90 mt-2 max-w-sm">
            Your presence and blessings are truly cherished.
          </p>

          <div className="text-[11px] font-serif text-[#E8AC36]/80 uppercase tracking-widest mt-6">
            {coupleNames} &bull; Wedfolio
          </div>
        </div>
      </div>
    </footer>
  );
}
