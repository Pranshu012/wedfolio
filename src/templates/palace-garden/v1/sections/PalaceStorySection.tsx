'use client';

import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
  type Variants,
} from 'motion/react';
import type { PublicCouple } from '@/modules/publishing/domain/public-snapshot.schema';
import { RoyalAvatar } from '@/components/shared/RoyalImage';
import { SectionDivider } from '../components/SectionDivider';
import { PalaceEdgeArches, RoyalPaperTexture } from '../components/RoyalArchMotifs';
import { MOTION_EASINGS } from '@/lib/design-system/motion';

interface PalaceStorySectionProps {
  couple: PublicCouple;
  groomFirst?: boolean;
}

function getColumnContainerVariants(reduce: boolean, delay = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        delayChildren: reduce ? 0 : delay,
        staggerChildren: reduce ? 0 : 0.08,
      },
    },
  };
}

function getPortraitRevealVariants(reduce: boolean, sideIndex: number): Variants {
  const startX = sideIndex === 0 ? -36 : 36;
  return {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, x: startX, y: 32, scale: 0.91 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: reduce ? 0.01 : 0.78,
        ease: MOTION_EASINGS.ceremonial,
      },
    },
  };
}

function getTextRevealVariants(reduce: boolean): Variants {
  return {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0.01 : 0.6,
        ease: MOTION_EASINGS.ceremonial,
      },
    },
  };
}

function getRuleDrawVariants(reduce: boolean): Variants {
  return {
    hidden: reduce ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 },
    visible: {
      opacity: 1,
      scaleX: 1,
      transition: {
        duration: reduce ? 0.01 : 0.65,
        ease: MOTION_EASINGS.ceremonial,
      },
    },
  };
}

function CoupleMemberColumn({
  member,
  fallbackLetter,
  roleTitle,
  sideIndex,
  portraitParallaxY,
  shouldReduceMotion,
}: {
  member: PublicCouple['bride'];
  fallbackLetter: string;
  roleTitle: string;
  sideIndex: number;
  portraitParallaxY: MotionValue<number>;
  shouldReduceMotion: boolean;
}) {
  return (
    <motion.div
      variants={getColumnContainerVariants(shouldReduceMotion, sideIndex * 0.14)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '0px 0px -15% 0px' }}
      className="flex flex-col items-center text-center px-4 sm:px-8"
    >
      {/* Scroll-Depth Wrapper around Arched Portrait Reveal */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: portraitParallaxY }}
        className="mb-7 relative"
      >
        {/* Arched Portrait Frame with Animated Gold Halo Ring & Gentle Floating Motion */}
        <motion.div
          variants={getPortraitRevealVariants(shouldReduceMotion, sideIndex)}
          whileHover={
            shouldReduceMotion
              ? undefined
              : {
                  y: -5,
                  scale: 1.02,
                  transition: { duration: 0.3, ease: MOTION_EASINGS.ceremonial },
                }
          }
          whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
          className="relative group/portrait"
        >
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    y: [0, -6, 0],
                  }
            }
            transition={{
              duration: 5.5,
              delay: sideIndex * 1.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative"
          >
            {/* Outer arched antique-gold aura ring gently breathing */}
            <motion.div
              aria-hidden="true"
              animate={
                shouldReduceMotion
                  ? { opacity: 0.55, scale: 1 }
                  : {
                      opacity: [0.42, 0.82, 0.42],
                      scale: [1, 1.018, 1],
                    }
              }
              transition={{
                duration: 5.5,
                delay: sideIndex * 1.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute -inset-2.5 rounded-t-full rounded-b-2xl border border-[#C5A052]/65 transition-colors duration-500 group-hover/portrait:border-[#C5A052]/90"
            />

            <RoyalAvatar
              src={member.avatarUrl}
              alt={member.fullName}
              fallbackLetter={fallbackLetter}
              roleTitle={roleTitle}
              shape="arch"
              themeVariant="palace"
              animatePortrait
              animationDelay={sideIndex * 1.8}
              className="w-48 h-60 sm:w-56 sm:h-72"
            />

            {/* Subtle Champagne-Gold Light Sheen Sweep Across Arch Once on Reveal */}
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                variants={{
                  hidden: { x: '-140%', opacity: 0 },
                  visible: {
                    x: '220%',
                    opacity: [0, 0.55, 0],
                    transition: {
                      duration: 1.1,
                      delay: 0.35 + sideIndex * 0.14,
                      ease: MOTION_EASINGS.ceremonial,
                    },
                  },
                }}
                className="pointer-events-none absolute inset-0 rounded-t-full rounded-b-xl overflow-hidden"
              >
                <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-[#FFFDF8]/60 to-transparent -skew-x-12" />
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.span
        variants={getTextRevealVariants(shouldReduceMotion)}
        className="font-cinzel text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#A17C43] font-semibold"
      >
        {roleTitle}
      </motion.span>

      <motion.h3
        variants={getTextRevealVariants(shouldReduceMotion)}
        className="font-cormorant text-3xl sm:text-4xl font-bold text-[#721F37] mt-1.5 tracking-wide"
      >
        {member.fullName}
      </motion.h3>

      <motion.div
        aria-hidden="true"
        variants={getRuleDrawVariants(shouldReduceMotion)}
        className="w-12 h-px bg-[#C5A052]/70 my-3 origin-center"
      />

      {member.bio && (
        <motion.p
          variants={getTextRevealVariants(shouldReduceMotion)}
          className="text-base sm:text-lg font-cormorant italic text-[#49352E] leading-relaxed max-w-xs"
        >
          {member.bio}
        </motion.p>
      )}
    </motion.div>
  );
}

export function PalaceStorySection({ couple, groomFirst = false }: PalaceStorySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const archBackdropY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const firstParallaxY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const secondParallaxY = useTransform(scrollYProgress, [0, 1], [24, -12]);

  const firstPartner = groomFirst
    ? { member: couple.groom, fallbackLetter: 'P', roleTitle: 'The Groom' }
    : { member: couple.bride, fallbackLetter: 'S', roleTitle: 'The Bride' };
  const secondPartner = groomFirst
    ? { member: couple.bride, fallbackLetter: 'S', roleTitle: 'The Bride' }
    : { member: couple.groom, fallbackLetter: 'P', roleTitle: 'The Groom' };

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-4 md:px-8 bg-[#FFF6E9] overflow-hidden border-t border-[#C5A052]/30"
    >
      <RoyalPaperTexture opacity={0.14} />

      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: archBackdropY }}
        className="pointer-events-none absolute inset-0"
      >
        <PalaceEdgeArches strokeColor="#C5A052" opacity={0.22} />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Staged Editorial Welcome Note */}
        <motion.div
          className="text-center max-w-xl mx-auto mb-16 sm:mb-20"
          variants={getColumnContainerVariants(!!shouldReduceMotion, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -12% 0px' }}
        >
          <motion.span
            variants={getTextRevealVariants(!!shouldReduceMotion)}
            className="inline-block font-cinzel text-[11px] uppercase tracking-[0.3em] text-[#A17C43] font-semibold"
          >
            With Warmth &amp; Joy
          </motion.span>
          <motion.h2
            variants={getTextRevealVariants(!!shouldReduceMotion)}
            className="text-3xl sm:text-4xl md:text-5xl font-cormorant text-[#54172C] font-semibold mt-1.5"
          >
            A Note of Invitation
          </motion.h2>
          <SectionDivider />
          <motion.p
            variants={getTextRevealVariants(!!shouldReduceMotion)}
            className="text-base sm:text-lg font-cormorant italic text-[#49352E] leading-relaxed"
          >
            {couple.story ||
              'It would mean so much to have you with us as we celebrate this special occasion. We look forward to sharing these moments with you.'}
          </motion.p>
        </motion.div>

        {/* Open Editorial Couple Composition */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Desktop Vertical Gold Hairline Separator + Popping Ampersand */}
          <motion.div
            aria-hidden="true"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            className="hidden md:flex flex-col items-center justify-center absolute left-1/2 top-8 bottom-8 -translate-x-1/2 pointer-events-none"
          >
            <motion.div
              variants={{
                hidden: shouldReduceMotion ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 },
                visible: {
                  scaleY: 1,
                  opacity: 1,
                  transition: { duration: 0.9, ease: MOTION_EASINGS.ceremonial },
                },
              }}
              className="w-px flex-1 origin-bottom bg-gradient-to-b from-transparent via-[#C5A052]/55 to-[#C5A052]/65"
            />
            <motion.span
              variants={{
                hidden: shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: {
                    duration: shouldReduceMotion ? 0.01 : 0.6,
                    delay: shouldReduceMotion ? 0 : 0.28,
                    ease: MOTION_EASINGS.ceremonial,
                  },
                },
              }}
              className="my-3 font-cormorant italic text-2xl text-[#C5A052]"
            >
              &amp;
            </motion.span>
            <motion.div
              variants={{
                hidden: shouldReduceMotion ? { scaleY: 1, opacity: 1 } : { scaleY: 0, opacity: 0 },
                visible: {
                  scaleY: 1,
                  opacity: 1,
                  transition: { duration: 0.9, ease: MOTION_EASINGS.ceremonial },
                },
              }}
              className="w-px flex-1 origin-top bg-gradient-to-b from-[#C5A052]/65 via-[#C5A052]/55 to-transparent"
            />
          </motion.div>

          <CoupleMemberColumn
            member={firstPartner.member}
            fallbackLetter={firstPartner.fallbackLetter}
            roleTitle={firstPartner.roleTitle}
            sideIndex={0}
            portraitParallaxY={firstParallaxY}
            shouldReduceMotion={!!shouldReduceMotion}
          />

          {/* Mobile-only Ornamental Ampersand Connector */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.45 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.65, ease: MOTION_EASINGS.ceremonial }}
            className="flex md:hidden items-center justify-center gap-3 w-44 mx-auto -my-2"
          >
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#C5A052]/65" />
            <span className="font-cormorant italic text-2xl text-[#C5A052]">&amp;</span>
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#C5A052]/65" />
          </motion.div>

          <CoupleMemberColumn
            member={secondPartner.member}
            fallbackLetter={secondPartner.fallbackLetter}
            roleTitle={secondPartner.roleTitle}
            sideIndex={1}
            portraitParallaxY={secondParallaxY}
            shouldReduceMotion={!!shouldReduceMotion}
          />
        </div>
      </div>
    </section>
  );
}

