'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { PublicCouple } from '@/modules/publishing/domain/public-snapshot.schema';
import { RoyalAvatar } from '@/components/shared/RoyalImage';
import { SectionDivider } from '../components/SectionDivider';
import { MOTION_EASINGS, getHeadingVariants } from '@/lib/design-system/motion';

interface PalaceStorySectionProps {
  couple: PublicCouple;
}

export function PalaceStorySection({ couple }: PalaceStorySectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-16 sm:py-24 px-4 md:px-8 max-w-5xl mx-auto">
      {/* Editorial Welcome Note */}
      <motion.div
        className="text-center max-w-xl mx-auto mb-14 sm:mb-20"
        variants={getHeadingVariants(!!shouldReduceMotion)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#302A2A] font-medium">
          A Note of Invitation
        </h2>
        <SectionDivider />
        <p className="text-sm sm:text-base font-serif italic text-[#302A2A]/85 leading-relaxed">
          {couple.story ||
            'It would mean so much to have you with us as we celebrate this special occasion. We look forward to sharing these moments with you.'}
        </p>
      </motion.div>

      {/* Couple Dual Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-stretch">
        {/* The Bride: Shreya */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: MOTION_EASINGS.ceremonial }}
          whileHover={shouldReduceMotion ? undefined : { y: -4, transition: { duration: 0.22 } }}
          className="flex flex-col items-center text-center p-6 sm:p-8 rounded-2xl bg-[#FFFBF5] border border-[#E8D8C8] shadow-[0_8px_24px_rgba(48,42,42,0.05)] hover:shadow-[0_16px_36px_rgba(48,42,42,0.09)] relative overflow-hidden transition-all"
        >
          {/* Subtle Marigold corner hairlines */}
          <div className="absolute top-0 right-0 w-7 h-7 pointer-events-none opacity-45 border-t border-r border-[#E8AC36] rounded-tr-2xl" />
          <div className="absolute bottom-0 left-0 w-7 h-7 pointer-events-none opacity-45 border-b border-l border-[#E8AC36] rounded-bl-2xl" />

          <div className="mb-6">
            <RoyalAvatar
              src={couple.bride.avatarUrl}
              alt={couple.bride.fullName}
              fallbackLetter="S"
              roleTitle="The Bride"
              shape="arch"
              themeVariant="palace"
            />
          </div>

          <span className="text-xs uppercase tracking-[0.25em] text-[#C83252] font-serif font-semibold">
            The Bride
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#302A2A] mt-1">
            {couple.bride.fullName}
          </h3>
          {couple.bride.bio && (
            <p className="text-sm sm:text-base font-serif italic text-[#302A2A]/80 mt-3 leading-relaxed max-w-sm">
              {couple.bride.bio}
            </p>
          )}
        </motion.div>

        {/* The Groom: Pranshu */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease: MOTION_EASINGS.ceremonial }}
          whileHover={shouldReduceMotion ? undefined : { y: -4, transition: { duration: 0.22 } }}
          className="flex flex-col items-center text-center p-6 sm:p-8 rounded-2xl bg-[#FFFBF5] border border-[#E8D8C8] shadow-[0_8px_24px_rgba(48,42,42,0.05)] hover:shadow-[0_16px_36px_rgba(48,42,42,0.09)] relative overflow-hidden transition-all"
        >
          {/* Subtle Marigold corner hairlines */}
          <div className="absolute top-0 right-0 w-7 h-7 pointer-events-none opacity-45 border-t border-r border-[#E8AC36] rounded-tr-2xl" />
          <div className="absolute bottom-0 left-0 w-7 h-7 pointer-events-none opacity-45 border-b border-l border-[#E8AC36] rounded-bl-2xl" />

          <div className="mb-6">
            <RoyalAvatar
              src={couple.groom.avatarUrl}
              alt={couple.groom.fullName}
              fallbackLetter="P"
              roleTitle="The Groom"
              shape="arch"
              themeVariant="palace"
            />
          </div>

          <span className="text-xs uppercase tracking-[0.25em] text-[#145E5B] font-serif font-semibold">
            The Groom
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#302A2A] mt-1">
            {couple.groom.fullName}
          </h3>
          {couple.groom.bio && (
            <p className="text-sm sm:text-base font-serif italic text-[#302A2A]/80 mt-3 leading-relaxed max-w-sm">
              {couple.groom.bio}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
