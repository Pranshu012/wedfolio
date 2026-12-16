'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { PalaceHeroIllustration } from '../components/PalaceHeroIllustration';
import { PalaceOpeningEnvelope } from '../components/PalaceOpeningEnvelope';
import { SectionDivider } from '../components/SectionDivider';
import { PalaceMandalaScratchReveal } from '../components/PalaceMandalaScratchReveal';
import type { PublicWeddingSnapshot } from '@/modules/publishing/domain/public-snapshot.schema';
import { MOTION_EASINGS } from '@/lib/design-system/motion';
import { assetUrl } from '@/lib/utils';
import { parseWeddingDateParts } from '@/lib/date-utils';

interface PalaceHeroSectionProps {
  content: PublicWeddingSnapshot;
}

export function PalaceHeroSection({ content }: PalaceHeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const coupleNames = `${content.couple.bride.fullName} & ${content.couple.groom.fullName}`;
  const dateParts = parseWeddingDateParts(content.eventDate);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const bgParallaxScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const copyParallaxY = useTransform(scrollYProgress, [0, 1], [0, -16]);

  return (
    <header
      ref={heroRef}
      className="relative min-h-[96vh] sm:min-h-screen flex flex-col items-center justify-start text-center pt-12 sm:pt-14 pb-24 sm:pb-32 overflow-hidden bg-[#FFF9F2]"
    >
      {/* 1. Continuous Editorial Rajasthani Palace Courtyard Background */}
      <PalaceHeroIllustration parallaxY={bgParallaxY} parallaxScale={bgParallaxScale} />

      {/* 2. Interactive Royal Burgundy Curtain Entrance */}
      <PalaceOpeningEnvelope
        sealText={content.interactive?.envelopeSealText || 'S & P'}
        weddingTitle={content.weddingTitle}
        coupleNames={coupleNames}
        eventDate={content.eventDate}
      />

      {/* 4. Central Content Area (Sunlit Alabaster, Royal Rani Crimson, Emerald & Gold) */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: copyParallaxY }}
        className="relative z-20 px-4 max-w-2xl mx-auto flex flex-col items-center mt-2 sm:mt-4 [text-shadow:0_1px_10px_rgba(255,249,242,0.92)] md:[text-shadow:none]"
      >
        {/* Sacred Traditional Invocation in Antique Gold */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: MOTION_EASINGS.ceremonial }}
          className="mb-2 sm:mb-3 px-4 sm:px-0"
        >
          <span className="text-[#9E6D16] sm:text-[#B88322] text-[11px] sm:text-sm font-serif tracking-[0.2em] sm:tracking-[0.3em] uppercase font-semibold">
            || Shree Vitaragaya Namah ||
          </span>
        </motion.div>

        {/* Sacred Antique-Gold Jain Symbol */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: MOTION_EASINGS.ceremonial }}
          className="mt-0.5 mb-3 sm:mb-4 flex items-center justify-center"
        >
          <img
            src={assetUrl('/themes/palace-garden/jain-symbol-gold.svg')}
            alt="Sacred Jain Symbol"
            className="w-6 h-7 sm:w-8 sm:h-9 object-contain"
          />
        </motion.div>

        {/* Families Eyebrow in Jewel Peacock Emerald */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: MOTION_EASINGS.ceremonial }}
          className="text-[#0E4D45] text-[11px] sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.25em] font-serif mt-2.5 sm:mt-3 font-semibold"
        >
          Together with their families
        </motion.p>

        {/* Grand Couple Names in Vibrant Royal Rani Crimson */}
        <motion.h1
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3, ease: MOTION_EASINGS.ceremonial }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-[#8C1643] tracking-wide mt-2 sm:mt-3 px-2 drop-shadow-[0_2px_10px_rgba(140,22,67,0.08)]"
        >
          {coupleNames}
        </motion.h1>

        {/* Editorial Hero Heading & Subtitle */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42, ease: MOTION_EASINGS.ceremonial }}
          className="mt-3 sm:mt-4 px-4 max-w-md mx-auto flex flex-col items-center"
        >
          <p className="text-xs sm:text-sm font-serif uppercase tracking-[0.24em] text-[#B82358] font-semibold">
            The Beginning of Forever
          </p>
          <p className="text-sm sm:text-base font-serif italic text-[#4F383F] mt-1 font-normal leading-relaxed">
            A celebration of love and togetherness.
          </p>
        </motion.div>

        {/* Antique Gold Ornamental Divider */}
        <SectionDivider className="my-3 sm:my-4" />

        {/* 4. Royal Ornamental Gold Mandala Scratch-to-Reveal Wedding Date */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: MOTION_EASINGS.ceremonial }}
          className="w-full flex justify-center mt-1 sm:mt-2"
        >
          <PalaceMandalaScratchReveal
            dateLine1={dateParts.dateLine1}
            dateLine2={dateParts.dateLine2}
            supportingText="The day we begin forever."
            smallHeading="A SPECIAL MOMENT"
            mainHeading="A Date to Remember"
            supportingLabel="OUR WEDDING DATE"
            foilInstruction="Scratch to reveal"
          />
        </motion.div>
      </motion.div>
    </header>
  );
}
