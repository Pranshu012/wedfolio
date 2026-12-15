'use client';

import React from 'react';
import { PalaceFooterIllustration } from '../components/PalaceFooterIllustration';
import { CoupleMonogram } from '@/components/shared/CoupleMonogram';

interface PalaceFooterSectionProps {
  coupleNames: string;
}

export function PalaceFooterSection({ coupleNames }: PalaceFooterSectionProps) {
  return (
    <footer className="relative text-center border-t border-[#EADBC8] bg-[#FFF9F2]">
      {/* Upper Illustration Area Blends Seamlessly Into Sunlit Alabaster */}
      <div className="pt-8 pb-2 px-4">
        <div className="max-w-lg mx-auto">
          <PalaceFooterIllustration />
        </div>
      </div>

      {/* Contrasting Royal Peacock Emerald Silk-Zari Closing Band */}
      <div className="bg-gradient-to-b from-[#0E4D45] to-[#08342F] text-[#FFF9F2] border-t border-[#D49E32]/50 pt-12 pb-14 px-4">
        <div className="max-w-md mx-auto flex flex-col items-center relative z-10">
          {/* Custom Couple Monogram Crest in Pearl Ivory Framed by Gold */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#D49E32]/80 bg-[#0A3C36] shadow-[0_6px_18px_rgba(0,0,0,0.2)] flex items-center justify-center p-2.5 mb-4">
            <CoupleMonogram
              tone="ivory"
              decorative
              className="w-full h-full"
            />
          </div>

          <span className="text-[#F3D37A] text-xs font-serif uppercase tracking-[0.28em] font-semibold">
            With Love
          </span>
          <h4 className="text-2xl sm:text-3xl font-serif font-bold text-[#FFFDF9] mt-2">
            {coupleNames}
          </h4>
          <p className="text-sm font-serif italic text-[#FFF9F2]/90 mt-2 max-w-sm">
            Your presence and blessings are truly cherished.
          </p>

          <div className="text-[11px] font-serif text-[#F3D37A]/80 uppercase tracking-widest mt-6">
            {coupleNames} &bull; Wedfolio
          </div>
        </div>
      </div>
    </footer>
  );
}
