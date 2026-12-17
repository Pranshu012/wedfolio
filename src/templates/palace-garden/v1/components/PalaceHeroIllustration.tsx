'use client';

import React from 'react';
import { motion, useReducedMotion, type MotionValue } from 'motion/react';
import { assetUrl } from '@/lib/utils';
import { MOTION_EASINGS } from '@/lib/design-system/motion';

interface PalaceHeroIllustrationProps {
  parallaxY?: MotionValue<number>;
  parallaxScale?: MotionValue<number>;
}

/**
 * Editorial Rajasthani Palace Courtyard Background System.
 * Renders warm sandstone cusped arches, jharokha lattice details, chhatri domes,
 * antique-gold filigree accents, and muted burgundy floral swags around the edges
 * and lower terrace while maintaining a luminous Champagne Ivory central wash
 * for effortless typography and Mandala legibility across desktop and mobile.
 */
export function PalaceHeroIllustration({ parallaxY, parallaxScale }: PalaceHeroIllustrationProps = {}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none bg-[#FFF9F2]">
      {/* 1. RESPONSIVE COURTYARD ILLUSTRATION (Fetches only active viewport WebP) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.25, ease: MOTION_EASINGS.ceremonial }}
        style={shouldReduceMotion ? undefined : { y: parallaxY, scale: parallaxScale }}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <picture className="block w-full h-full opacity-[0.42] md:opacity-[0.62]">
          <source
            media="(min-width: 768px)"
            srcSet={assetUrl('/themes/palace-garden/palace-courtyard-desktop.webp')}
          />
          <img
            src={assetUrl('/themes/palace-garden/palace-courtyard-mobile.webp')}
            alt=""
            aria-hidden="true"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover object-bottom"
          />
        </picture>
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
            'radial-gradient(ellipse 78% 58% at 50% 40%, rgba(255, 249, 242, 0.9) 0%, rgba(255, 249, 242, 0.68) 62%, rgba(255, 249, 242, 0.18) 100%), linear-gradient(180deg, rgba(255, 249, 242, 0.62) 0%, rgba(255, 249, 242, 0.15) 26%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      {/* 4. Whisper Top Edge Vignette */}
      <div
        className="absolute inset-x-0 top-0 h-14 sm:h-14 bg-gradient-to-b from-[#FFF9F2]/65 md:from-[#FFF9F2]/45 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* 5. Gentle Seamless Bottom Dissolve into Countdown Band */}
      <div
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FFF9F2] via-[#FFF9F2]/75 sm:via-[#FFF9F2]/60 to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}

export { PalaceHeroIllustration as PalaceHeroBackground };
