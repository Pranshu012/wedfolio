'use client';

import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion, type Variants } from 'motion/react';
import type { PublicFamilyMember } from '@/modules/publishing/domain/public-snapshot.schema';
import { SectionDivider } from '../components/SectionDivider';
import { PalaceEdgeArches, RoyalPaperTexture } from '../components/RoyalArchMotifs';
import { MOTION_EASINGS } from '@/lib/design-system/motion';

interface PalaceFamilySectionProps {
  family: PublicFamilyMember[];
  groomFirst?: boolean;
}

function isParentRelation(relation: string): boolean {
  const lower = relation.toLowerCase();
  return lower.includes('parent') || lower.includes('mother') || lower.includes('father');
}

function stripHonorificPrefixes(name: string): string {
  return name.replace(/\b(?:Mr|Mrs|Ms|Dr|Prof|Shri|Smt)\.?\s+/gi, '').trim();
}

function getPanelVariants(reduce: boolean, panelIndex: number, fastSwitch = false): Variants {
  const startX = panelIndex === 0 ? -28 : 28;
  return {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, x: startX, y: fastSwitch ? 14 : 30, scale: 0.95 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: reduce ? 0.01 : fastSwitch ? 0.3 : 0.65,
        delay: reduce ? 0 : fastSwitch ? panelIndex * 0.04 : panelIndex * 0.1,
        ease: MOTION_EASINGS.ceremonial,
        staggerChildren: reduce ? 0 : fastSwitch ? 0.025 : 0.05,
      },
    },
  };
}

function getInnerItemVariants(reduce: boolean, fastSwitch = false): Variants {
  return {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: fastSwitch ? 8 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0.01 : fastSwitch ? 0.24 : 0.52,
        ease: MOTION_EASINGS.ceremonial,
      },
    },
  };
}

function getPathDrawVariants(reduce: boolean, delay = 0.1): Variants {
  return {
    hidden: reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        duration: reduce ? 0.01 : 0.72,
        delay: reduce ? 0 : delay,
        ease: MOTION_EASINGS.ceremonial,
      },
    },
  };
}

/**
 * Delicate muted antique-gold (#A78648) animated corner ornament for symmetrical family cards.
 */
function DelicateCornerOrnament({
  position,
  shouldReduceMotion = false,
}: {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  shouldReduceMotion?: boolean;
}) {
  const transforms: Record<typeof position, string> = {
    'top-left': 'top-3 left-3',
    'top-right': 'top-3 right-3 -scale-x-100',
    'bottom-left': 'bottom-3 left-3 -scale-y-100',
    'bottom-right': 'bottom-3 right-3 -scale-x-100 -scale-y-100',
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      className={`pointer-events-none select-none absolute w-7 h-7 sm:w-8 sm:h-8 ${transforms[position]}`}
    >
      <motion.path
        d="M36 4 H10 C6.5 4 4 6.5 4 10 V36"
        stroke="#A78648"
        strokeOpacity="0.58"
        strokeWidth="1"
        variants={getPathDrawVariants(shouldReduceMotion, 0.05)}
      />
      <motion.path
        d="M26 8 C19 8 13 12 11 18 C10 21 8 24 8 28"
        stroke="#A78648"
        strokeOpacity="0.42"
        strokeWidth="0.85"
        variants={getPathDrawVariants(shouldReduceMotion, 0.1)}
      />
      <motion.circle
        cx="11.5"
        cy="11.5"
        r="2.2"
        stroke="#A78648"
        strokeOpacity="0.7"
        strokeWidth="0.9"
        variants={{
          hidden: shouldReduceMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 },
          visible: {
            scale: 1,
            opacity: 1,
            transition: { duration: 0.25, delay: shouldReduceMotion ? 0 : 0.14, ease: MOTION_EASINGS.ceremonial },
          },
        }}
      />
      <circle cx="11.5" cy="11.5" r="0.9" fill="#A78648" fillOpacity="0.85" />
    </svg>
  );
}

function FamilyColumnPanel({
  heading,
  members,
  panelIndex = 0,
  fastSwitch = false,
  shouldReduceMotion = false,
}: {
  heading: string;
  members: PublicFamilyMember[];
  panelIndex?: number;
  fastSwitch?: boolean;
  shouldReduceMotion?: boolean;
}) {
  const sortedMembers = useMemo(
    () => [...members].sort((a, b) => Number(isParentRelation(b.relation)) - Number(isParentRelation(a.relation))),
    [members]
  );

  const innerItemVariants = getInnerItemVariants(shouldReduceMotion, fastSwitch);

  return (
    <motion.div
      variants={getPanelVariants(shouldReduceMotion, panelIndex, fastSwitch)}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -3,
              transition: { duration: 0.25, ease: MOTION_EASINGS.ceremonial },
            }
      }
      className="relative h-full flex flex-col justify-center py-10 px-7 sm:py-12 sm:px-10 rounded-xl bg-[#FBF3E6] border border-[#A78648]/45 hover:border-[#A78648]/75 shadow-[0_8px_24px_rgba(112,38,58,0.06)] hover:shadow-[0_14px_32px_rgba(112,38,58,0.1)] transition-[border-color,box-shadow] duration-300 overflow-hidden"
    >
      {/* Subtle Inner Hairline & Animated Symmetrical Muted-Gold Corner Ornaments */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 border border-[#A78648]/22 rounded-lg"
      />
      <DelicateCornerOrnament position="top-left" shouldReduceMotion={shouldReduceMotion} />
      <DelicateCornerOrnament position="top-right" shouldReduceMotion={shouldReduceMotion} />
      <DelicateCornerOrnament position="bottom-left" shouldReduceMotion={shouldReduceMotion} />
      <DelicateCornerOrnament position="bottom-right" shouldReduceMotion={shouldReduceMotion} />

      {/* Subtle Antique-Gold Shimmer Sweep Across Card Once on Reveal */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          variants={{
            hidden: { x: '-140%', opacity: 0 },
            visible: {
              x: '220%',
              opacity: [0, 0.42, 0],
              transition: {
                duration: 1.05,
                delay: 0.25 + panelIndex * 0.1,
                ease: MOTION_EASINGS.ceremonial,
              },
            },
          }}
          className="pointer-events-none absolute inset-0 rounded-xl overflow-hidden"
        >
          <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-[#FFFDF8]/65 to-transparent -skew-x-12" />
        </motion.div>
      )}

      <div className="relative z-10 text-center flex flex-col items-center">
        {/* Card Section Label: WITH BLESSINGS OF */}
        <motion.span
          variants={innerItemVariants}
          className="font-lato text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#A78648] font-bold"
        >
          WITH BLESSINGS OF
        </motion.span>

        {/* Family Heading in Deep Burgundy (#70263A) */}
        <motion.h3
          variants={innerItemVariants}
          className="font-cormorant text-[28px] sm:text-[32px] font-semibold text-[#70263A] mt-2 leading-tight tracking-wide"
        >
          {heading}
        </motion.h3>

        {/* Animated Delicate Muted-Gold Ornamental Divider */}
        <motion.div
          aria-hidden="true"
          variants={{
            hidden: shouldReduceMotion ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 },
            visible: {
              opacity: 1,
              scaleX: 1,
              transition: { duration: shouldReduceMotion ? 0.01 : 0.55, ease: MOTION_EASINGS.ceremonial },
            },
          }}
          className="flex items-center justify-center gap-2.5 w-24 my-5 sm:my-6 origin-center"
        >
          <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#A78648]/65" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#A78648]/80" />
          <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#A78648]/65" />
        </motion.div>

        <div className="space-y-6 w-full">
          {sortedMembers.map((member, idx) => {
            const cleanName = stripHonorificPrefixes(member.name);
            return (
              <motion.div
                key={cleanName + member.relation + idx}
                variants={innerItemVariants}
                className="flex flex-col items-center"
              >
                {idx > 0 && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center gap-2.5 w-24 mb-5 opacity-75"
                  >
                    <span className="flex-1 h-px bg-[#A78648]/40" />
                    <span className="w-1 h-1 rotate-45 bg-[#A78648]/70" />
                    <span className="flex-1 h-px bg-[#A78648]/40" />
                  </div>
                )}

                {/* Subheading (PARENTS OF THE BRIDE / GROOM) */}
                <span className="font-lato text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#A78648] font-bold">
                  {member.relation}
                </span>

                {/* Family Names in Elegant Serif Deep Burgundy (#70263A) */}
                <p className="font-cormorant text-[25px] sm:text-[29px] font-semibold text-[#70263A] tracking-wide leading-snug mt-2">
                  {cleanName}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

export function PalaceFamilySection({ family, groomFirst = false }: PalaceFamilySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeSide, setActiveSide] = useState<'all' | 'bride' | 'groom'>('all');
  const [hasSwitchedTab, setHasSwitchedTab] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const archBackdropY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  const brideMembers = useMemo(() => family.filter((m) => m.side === 'bride'), [family]);
  const groomMembers = useMemo(() => family.filter((m) => m.side === 'groom'), [family]);

  const orderedSides = groomFirst
    ? [
        { key: 'groom' as const, label: "Groom's Family", members: groomMembers },
        { key: 'bride' as const, label: "Bride's Family", members: brideMembers },
      ]
    : [
        { key: 'bride' as const, label: "Bride's Family", members: brideMembers },
        { key: 'groom' as const, label: "Groom's Family", members: groomMembers },
      ];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-24 px-5 sm:px-6 md:px-8 bg-[#EDE0CE] border-t border-[#A78648]/30 overflow-hidden"
    >
      <RoyalPaperTexture opacity={0.14} />

      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: archBackdropY }}
        className="pointer-events-none absolute inset-0"
      >
        <PalaceEdgeArches strokeColor="#A78648" opacity={0.14} />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Staged Section Heading */}
        <motion.div
          className="text-center mb-12 sm:mb-14"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -12% 0px' }}
        >
          <motion.span
            variants={getInnerItemVariants(!!shouldReduceMotion)}
            className="inline-block font-lato text-[11px] uppercase tracking-[0.3em] text-[#A78648] font-bold"
          >
            With Gratitude
          </motion.span>
          <motion.h2
            variants={getInnerItemVariants(!!shouldReduceMotion)}
            className="text-3xl sm:text-4xl md:text-5xl font-cormorant text-[#70263A] font-semibold mt-1.5"
          >
            The Families
          </motion.h2>
          <SectionDivider />

          {/* Interactive Filter Controls with Smooth Sliding Pill Indicator */}
          <motion.div
            variants={getInnerItemVariants(!!shouldReduceMotion)}
            className="inline-flex flex-wrap items-center justify-center gap-1.5 mt-6 p-1 rounded-full bg-[#FBF3E6]/75 border border-[#A78648]/35 shadow-xs"
          >
            {(
              [
                { key: 'all', label: 'Both Families' },
                ...orderedSides.map(({ key, label }) => ({ key, label })),
              ] as const
            ).map((tab) => {
              const active = activeSide === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setHasSwitchedTab(true);
                    setActiveSide(tab.key);
                  }}
                  className={`relative px-4 py-1.5 rounded-full font-lato text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-bold transition-colors duration-200 cursor-pointer ${
                    active ? 'text-[#FBF3E6]' : 'text-[#70263A]/80 hover:text-[#70263A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="familyTabActivePill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-[#70263A] border border-[#A78648]/80 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Two Symmetrical Family Cards (Side by Side on Desktop, Stacked Vertically on Mobile) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSide}
            initial="hidden"
            animate={hasSwitchedTab ? 'visible' : undefined}
            whileInView={hasSwitchedTab ? undefined : 'visible'}
            viewport={hasSwitchedTab ? undefined : { once: true, margin: '0px 0px -14% 0px' }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.14, ease: MOTION_EASINGS.ceremonial }}
            className={`grid gap-6 sm:gap-8 items-stretch ${
              activeSide === 'all' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 max-w-md mx-auto'
            }`}
          >
            {orderedSides.map(
              (side, idx) =>
                (activeSide === 'all' || activeSide === side.key) &&
                side.members.length > 0 && (
                  <FamilyColumnPanel
                    key={side.key}
                    heading={side.label}
                    members={side.members}
                    panelIndex={idx}
                    fastSwitch={hasSwitchedTab}
                    shouldReduceMotion={!!shouldReduceMotion}
                  />
                )
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
