'use client';

import React, { useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { PalaceHeroIllustration } from '../components/PalaceHeroIllustration';
import { PalaceOpeningEnvelope } from '../components/PalaceOpeningEnvelope';
import { SectionDivider } from '../components/SectionDivider';
import { PalaceMandalaScratchReveal } from '../components/PalaceMandalaScratchReveal';
import type { PublicWeddingSnapshot } from '@/modules/publishing/domain/public-snapshot.schema';
import { isGroomSideSlug } from '@/modules/publishing/services/public-wedding.service';
import { MOTION_EASINGS } from '@/lib/design-system/motion';
import { assetUrl } from '@/lib/utils';
import { parseWeddingDateParts } from '@/lib/date-utils';

interface PalaceHeroSectionProps {
  content: PublicWeddingSnapshot;
}

export function PalaceHeroSection({ content }: PalaceHeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [isInvitationOpened, setIsInvitationOpened] = useState(false);
  const isGroomFirst = isGroomSideSlug(content.slug);
  const coupleNames = isGroomFirst
    ? `${content.couple.groom.fullName} & ${content.couple.bride.fullName}`
    : `${content.couple.bride.fullName} & ${content.couple.groom.fullName}`;
  const dateParts = parseWeddingDateParts(content.eventDate);
  const shouldReduceMotion = useReducedMotion();

  const handleInvitationOpened = useCallback(() => {
    setIsInvitationOpened(true);
  }, []);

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
        sealText={content.interactive?.envelopeSealText || (isGroomFirst ? 'P & S' : 'S & P')}
        weddingTitle={content.weddingTitle}
        coupleNames={coupleNames}
        eventDate={content.eventDate}
        onOpenComplete={handleInvitationOpened}
      />

      {/* 4. Central Content Area (Warm Ivory, Deep Burgundy #851B3D, Deep Teal #125144, Gold #B58A3B) */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: copyParallaxY }}
        className="relative z-20 px-5 sm:px-6 max-w-4xl mx-auto flex flex-col items-center mt-2 sm:mt-4 [text-shadow:0_1px_10px_rgba(255,249,242,0.92)] md:[text-shadow:none]"
      >
        {/* Sacred Traditional Invocation in Antique Gold (#B58A3B) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: MOTION_EASINGS.ceremonial }}
          className="mb-5 sm:mb-6"
        >
          <span
            lang="sa"
            className="text-[#B58A3B] text-base sm:text-lg font-devanagari tracking-normal font-semibold"
          >
            {content.interactive?.invocationText || '|| श्री आदिनाथाय नमः ||'}
          </span>
        </motion.div>

        {/* Original Sacred Antique-Gold Jain Symbol SVG Asset */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: MOTION_EASINGS.ceremonial }}
          className="flex items-center justify-center"
        >
          <img
            src={assetUrl('/themes/palace-garden/jain-symbol-gold.svg')}
            alt="Sacred Jain Symbol"
            className="w-7 h-8 sm:w-9 sm:h-10 object-contain"
          />
        </motion.div>

        {/* Families Eyebrow in Deep Teal (#125144, Lato) */}
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: MOTION_EASINGS.ceremonial }}
          className="text-[#125144] text-[11px] sm:text-[13px] uppercase tracking-[0.2em] sm:tracking-[0.24em] font-lato mt-8 sm:mt-10 font-bold"
        >
          Together with their families
        </motion.p>

        {/* Grand Couple Names in Deep Burgundy (#851B3D, Cormorant Garamond, 42-48px mobile / 76-84px desktop) */}
        <motion.h1
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3, ease: MOTION_EASINGS.ceremonial }}
          className="text-[42px] min-[390px]:text-[46px] sm:text-[62px] md:text-[76px] lg:text-[80px] leading-[1.08] font-cormorant font-bold text-[#851B3D] tracking-[0.01em] sm:tracking-[0.02em] mt-4 sm:mt-5 px-1 drop-shadow-[0_2px_8px_rgba(133,27,61,0.06)]"
        >
          {coupleNames}
        </motion.h1>

        {/* Editorial Hero Tagline (#851B3D) & Supporting Sentence (#55443C, Lato) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42, ease: MOTION_EASINGS.ceremonial }}
          className="mt-5 sm:mt-6 max-w-md mx-auto flex flex-col items-center"
        >
          <p className="text-xs sm:text-sm font-cormorant uppercase tracking-[0.22em] sm:tracking-[0.25em] text-[#851B3D] font-bold">
            The Beginning of Forever
          </p>
          <p className="text-sm sm:text-[15px] font-lato text-[#55443C] mt-3 sm:mt-4 font-normal leading-relaxed">
            A celebration of love and togetherness.
          </p>
        </motion.div>

        {/* Antique Gold Ornamental Divider (Tightened top/bottom margin) */}
        <SectionDivider className="mt-4 mb-0 sm:mt-5 sm:mb-0" />

        {/* 4. Royal Ornamental Gold Mandala Scratch-to-Reveal Wedding Date (36-44px mobile / 55-65px desktop gap) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: MOTION_EASINGS.ceremonial }}
          className="w-full flex justify-center mt-10 sm:mt-[60px]"
        >
          <PalaceMandalaScratchReveal
            isReady={isInvitationOpened}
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
