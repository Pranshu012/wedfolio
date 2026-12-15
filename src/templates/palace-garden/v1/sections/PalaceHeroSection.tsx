'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CornerBotanicals } from '../components/CornerBotanicals';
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
  const coupleNames = `${content.couple.bride.fullName} & ${content.couple.groom.fullName}`;
  const dateParts = parseWeddingDateParts(content.eventDate);
  const shouldReduceMotion = useReducedMotion();

  return (
    <header className="relative min-h-[96vh] sm:min-h-screen flex flex-col items-center justify-start text-center pt-8 sm:pt-14 pb-20 sm:pb-32 overflow-hidden bg-[#FFF4E8]">
      {/* 1. Continuous Royal Watercolor Palace Garden Background Layer (Desktop & Mobile) */}
      <PalaceHeroIllustration />

      {/* 2. Corner Watercolor Botanical Roses (Top Left & Top Right) */}
      <CornerBotanicals />

      {/* 3. Interactive Wax Seal Opening Envelope Modal */}
      <PalaceOpeningEnvelope
        sealText={content.interactive?.envelopeSealText || 'S & P'}
        weddingTitle={content.weddingTitle}
        coupleNames={coupleNames}
        eventDate={content.eventDate}
      />

      {/* 4. Central Content Area (Warm Ivory & Festive Accents) */}
      <div className="relative z-20 px-4 max-w-2xl mx-auto flex flex-col items-center mt-2 sm:mt-4">
        {/* Sacred Traditional Mantra in Vibrant Raspberry */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: MOTION_EASINGS.ceremonial }}
          className="mb-2"
        >
          <span className="text-[#C83252] text-xs sm:text-sm font-serif tracking-[0.3em] uppercase font-semibold">
            || Shree Ganeshay Namah ||
          </span>
        </motion.div>

        {/* Sacred Marigold Ganesha Line-art Emblem */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: MOTION_EASINGS.ceremonial }}
          className="my-1.5 flex items-center justify-center"
        >
          <img
            src={assetUrl('/themes/palace-garden/ganesha-gold.svg')}
            alt="Lord Ganesha Emblem"
            className="w-12 h-12 sm:w-14 sm:h-14 opacity-95"
          />
        </motion.div>

        {/* Families Eyebrow in Deep Teal */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: MOTION_EASINGS.ceremonial }}
          className="text-[#145E5B] text-xs sm:text-sm uppercase tracking-[0.25em] font-serif mt-2 font-medium"
        >
          Together with their families
        </motion.p>

        {/* Grand Couple Names (Primary Hero Focal Point) */}
        <motion.h1
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3, ease: MOTION_EASINGS.ceremonial }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-[#302A2A] tracking-wide mt-2 sm:mt-3 px-2"
        >
          {coupleNames}
        </motion.h1>

        {/* Minimal Editorial Hero Heading & Subtitle with Raspberry & Coral Highlights */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42, ease: MOTION_EASINGS.ceremonial }}
          className="mt-3 sm:mt-4 px-4 max-w-md mx-auto flex flex-col items-center"
        >
          <p className="text-xs sm:text-sm font-serif uppercase tracking-[0.22em] text-[#C83252] font-semibold">
            The Beginning of Forever
          </p>
          <p className="text-sm sm:text-base font-serif italic text-[#302A2A]/85 mt-1 font-normal leading-relaxed">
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
            foilTagline="A LITTLE SURPRISE AWAITS"
            foilInstructionLine1="Scratch to reveal"
            foilInstructionLine2="our wedding date"
          />
        </motion.div>
      </div>
    </header>
  );
}
