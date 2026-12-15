'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { assetUrl } from '@/lib/utils';
import { MOTION_EASINGS } from '@/lib/design-system/motion';

/**
 * Editorial Rajasthani Palace Courtyard Background System.
 * Renders warm sandstone cusped arches, jharokha lattice details, chhatri domes,
 * antique-gold filigree accents, and muted burgundy floral swags around the edges
 * and lower terrace while maintaining a luminous Champagne Ivory central wash
 * for effortless typography and Mandala legibility across desktop and mobile.
 */
export function PalaceHeroIllustration() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none bg-[#FFF9F2]">
      {/* 1. DESKTOP LANDSCAPE COMPOSITION (16:9 Rajasthani Sandstone Courtyard) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0.62 } : { opacity: 0 }}
        animate={{ opacity: 0.62 }}
        transition={{ duration: 1.25, ease: MOTION_EASINGS.ceremonial }}
        className="hidden md:block absolute inset-0 w-full h-full"
      >
        <img
          src={assetUrl('/themes/palace-garden/palace-courtyard-desktop.jpg')}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-bottom"
        />
      </motion.div>

      {/* 2. MOBILE PORTRAIT COMPOSITION (9:16 Rajasthani Arches & Courtyard) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 0.58 } : { opacity: 0 }}
        animate={{ opacity: 0.58 }}
        transition={{ duration: 1.25, ease: MOTION_EASINGS.ceremonial }}
        className="block md:hidden absolute inset-0 w-full h-full"
      >
        <img
          src={assetUrl('/themes/palace-garden/palace-courtyard-mobile.jpg')}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* 3. Subtle Champagne Ivory Radial Glow Behind Central Hero Copy & Mandala */}
      <div
        className="hidden md:block absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 46% 52% at 50% 42%, rgba(255, 246, 233, 0.72) 0%, rgba(255, 249, 242, 0.36) 56%, transparent 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="block md:hidden absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 42% at 50% 26%, rgba(255, 246, 233, 0.84) 0%, rgba(255, 249, 242, 0.48) 58%, transparent 100%), radial-gradient(ellipse 56% 34% at 50% 56%, rgba(255, 246, 233, 0.58) 0%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* 4. Whisper Top Edge Vignette */}
      <div
        className="absolute inset-x-0 top-0 h-10 sm:h-14 bg-gradient-to-b from-[#FFF9F2]/45 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* 5. Gentle Seamless Bottom Dissolve into Countdown Band */}
      <div
        className="absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-t from-[#FFF9F2] via-[#FFF9F2]/60 to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}

export { PalaceHeroIllustration as PalaceHeroBackground };
