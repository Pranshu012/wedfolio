'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { PublicCouple } from '@/modules/publishing/domain/public-snapshot.schema';
import { RoyalAvatar } from '@/components/shared/RoyalImage';
import { SectionDivider } from '../components/SectionDivider';
import { PalaceEdgeArches, RoyalPaperTexture } from '../components/RoyalArchMotifs';
import { MOTION_EASINGS, getHeadingVariants } from '@/lib/design-system/motion';

interface PalaceStorySectionProps {
  couple: PublicCouple;
}

export function PalaceStorySection({ couple }: PalaceStorySectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative py-20 sm:py-28 px-4 md:px-8 bg-[#FFF6E9] overflow-hidden border-t border-[#C5A052]/30">
      <RoyalPaperTexture opacity={0.14} />
      <PalaceEdgeArches strokeColor="#C5A052" opacity={0.2} />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Editorial Welcome Note */}
        <motion.div
          className="text-center max-w-xl mx-auto mb-16 sm:mb-20"
          variants={getHeadingVariants(!!shouldReduceMotion)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="font-cinzel text-[11px] uppercase tracking-[0.3em] text-[#A17C43] font-semibold">
            With Warmth &amp; Joy
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-cormorant text-[#54172C] font-semibold mt-1.5">
            A Note of Invitation
          </h2>
          <SectionDivider />
          <p className="text-base sm:text-lg font-cormorant italic text-[#49352E] leading-relaxed">
            {couple.story ||
              'It would mean so much to have you with us as we celebrate this special occasion. We look forward to sharing these moments with you.'}
          </p>
        </motion.div>

        {/* Open Editorial Couple Composition (No Rectangular Cards) */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-16 items-start">
          {/* Desktop Vertical Gold Hairline Separator */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0 }}
            whileInView={{ opacity: 1, scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: MOTION_EASINGS.ceremonial }}
            className="hidden md:flex flex-col items-center justify-center absolute left-1/2 top-8 bottom-8 -translate-x-1/2 origin-top pointer-events-none"
          >
            <div className="w-px flex-1 bg-gradient-to-b from-transparent via-[#C5A052]/55 to-transparent" />
            <span className="my-3 font-cormorant italic text-xl text-[#C5A052]">&amp;</span>
            <div className="w-px flex-1 bg-gradient-to-b from-transparent via-[#C5A052]/55 to-transparent" />
          </motion.div>

          {/* The Bride: Shreya */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: MOTION_EASINGS.ceremonial }}
            className="flex flex-col items-center text-center px-4 sm:px-8"
          >
            <div className="mb-7 relative">
              <RoyalAvatar
                src={couple.bride.avatarUrl}
                alt={couple.bride.fullName}
                fallbackLetter="S"
                roleTitle="The Bride"
                shape="arch"
                themeVariant="palace"
                className="w-48 h-60 sm:w-56 sm:h-72"
              />
            </div>

            <span className="font-cinzel text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#A17C43] font-semibold">
              The Bride
            </span>
            <h3 className="font-cormorant text-3xl sm:text-4xl font-bold text-[#721F37] mt-1.5 tracking-wide">
              {couple.bride.fullName}
            </h3>
            <div aria-hidden="true" className="w-10 h-px bg-[#C5A052]/65 my-3" />
            {couple.bride.bio && (
              <p className="text-base sm:text-lg font-cormorant italic text-[#49352E] leading-relaxed max-w-xs">
                {couple.bride.bio}
              </p>
            )}
          </motion.div>

          {/* The Groom: Pranshu */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.12, ease: MOTION_EASINGS.ceremonial }}
            className="flex flex-col items-center text-center px-4 sm:px-8"
          >
            <div className="mb-7 relative">
              <RoyalAvatar
                src={couple.groom.avatarUrl}
                alt={couple.groom.fullName}
                fallbackLetter="P"
                roleTitle="The Groom"
                shape="arch"
                themeVariant="palace"
                className="w-48 h-60 sm:w-56 sm:h-72"
              />
            </div>

            <span className="font-cinzel text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#A17C43] font-semibold">
              The Groom
            </span>
            <h3 className="font-cormorant text-3xl sm:text-4xl font-bold text-[#721F37] mt-1.5 tracking-wide">
              {couple.groom.fullName}
            </h3>
            <div aria-hidden="true" className="w-10 h-px bg-[#C5A052]/65 my-3" />
            {couple.groom.bio && (
              <p className="text-base sm:text-lg font-cormorant italic text-[#49352E] leading-relaxed max-w-xs">
                {couple.groom.bio}
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
