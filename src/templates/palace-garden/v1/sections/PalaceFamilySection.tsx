'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import type { PublicFamilyMember } from '@/modules/publishing/domain/public-snapshot.schema';
import { SectionDivider } from '../components/SectionDivider';
import { RoyalPaperTexture } from '../components/RoyalArchMotifs';
import { MOTION_EASINGS, getHeadingVariants } from '@/lib/design-system/motion';

interface PalaceFamilySectionProps {
  family: PublicFamilyMember[];
}

function isParentRelation(relation: string): boolean {
  const lower = relation.toLowerCase();
  return lower.includes('parent') || lower.includes('mother') || lower.includes('father');
}

function stripHonorificPrefixes(name: string): string {
  return name.replace(/\b(?:Mr|Mrs|Ms|Dr|Prof|Shri|Smt)\.?\s+/gi, '').trim();
}

/**
 * Delicate muted antique-gold (#A78648) corner ornament for symmetrical family cards.
 */
function DelicateCornerOrnament({
  position,
}: {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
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
      <path
        d="M36 4 H10 C6.5 4 4 6.5 4 10 V36"
        stroke="#A78648"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <path
        d="M26 8 C19 8 13 12 11 18 C10 21 8 24 8 28"
        stroke="#A78648"
        strokeOpacity="0.4"
        strokeWidth="0.85"
      />
      <circle cx="11.5" cy="11.5" r="2.2" stroke="#A78648" strokeOpacity="0.7" strokeWidth="0.9" />
      <circle cx="11.5" cy="11.5" r="0.9" fill="#A78648" fillOpacity="0.85" />
    </svg>
  );
}

function FamilyColumnPanel({
  heading,
  members,
  panelIndex = 0,
  shouldReduceMotion = false,
}: {
  heading: string;
  members: PublicFamilyMember[];
  panelIndex?: number;
  shouldReduceMotion?: boolean;
}) {
  const sortedMembers = useMemo(
    () => [...members].sort((a, b) => Number(isParentRelation(b.relation)) - Number(isParentRelation(a.relation))),
    [members]
  );

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.65,
        delay: shouldReduceMotion ? 0 : panelIndex * 0.1,
        ease: MOTION_EASINGS.ceremonial,
      }}
      className="relative h-full flex flex-col justify-center py-10 px-7 sm:py-12 sm:px-10 rounded-xl bg-[#FBF3E6] border border-[#A78648]/45 shadow-[0_6px_20px_rgba(112,38,58,0.05)] overflow-hidden"
    >
      {/* Subtle Inner Hairline & Symmetrical Muted-Gold Corner Ornaments */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 border border-[#A78648]/22 rounded-lg"
      />
      <DelicateCornerOrnament position="top-left" />
      <DelicateCornerOrnament position="top-right" />
      <DelicateCornerOrnament position="bottom-left" />
      <DelicateCornerOrnament position="bottom-right" />

      <div className="relative z-10 text-center flex flex-col items-center">
        {/* Card Section Label: WITH BLESSINGS OF */}
        <span className="font-lato text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#A78648] font-bold">
          WITH BLESSINGS OF
        </span>

        {/* Family Heading in Deep Burgundy (#70263A) */}
        <h3 className="font-cormorant text-[28px] sm:text-[32px] font-semibold text-[#70263A] mt-2 leading-tight tracking-wide">
          {heading}
        </h3>

        {/* Delicate Muted-Gold Ornamental Divider */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-2.5 w-24 my-5 sm:my-6"
        >
          <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#A78648]/65" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#A78648]/80" />
          <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#A78648]/65" />
        </div>

        <div className="space-y-6 w-full">
          {sortedMembers.map((member, idx) => {
            const cleanName = stripHonorificPrefixes(member.name);
            return (
              <motion.div
                key={cleanName + member.relation + idx}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.45,
                  delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.07,
                  ease: MOTION_EASINGS.ceremonial,
                }}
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

export function PalaceFamilySection({ family }: PalaceFamilySectionProps) {
  const [activeSide, setActiveSide] = useState<'all' | 'bride' | 'groom'>('all');
  const shouldReduceMotion = useReducedMotion();

  const brideMembers = useMemo(() => family.filter((m) => m.side === 'bride'), [family]);
  const groomMembers = useMemo(() => family.filter((m) => m.side === 'groom'), [family]);

  return (
    <section className="relative py-20 sm:py-24 px-5 sm:px-6 md:px-8 bg-[#EDE0CE] border-t border-[#A78648]/30 overflow-hidden">
      <RoyalPaperTexture opacity={0.14} />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-12 sm:mb-14"
          variants={getHeadingVariants(!!shouldReduceMotion)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="font-lato text-[11px] uppercase tracking-[0.3em] text-[#A78648] font-bold">
            With Gratitude
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-cormorant text-[#70263A] font-semibold mt-1.5">
            The Families
          </h2>
          <SectionDivider />

          {/* Preserved Interactive Filter Controls */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6">
            {(
              [
                { key: 'all', label: 'Both Families' },
                { key: 'bride', label: "Bride's Family" },
                { key: 'groom', label: "Groom's Family" },
              ] as const
            ).map((tab) => {
              const active = activeSide === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveSide(tab.key)}
                  className={`px-4 py-1.5 rounded-full font-lato text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-bold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#70263A] text-[#FBF3E6] border-[#A78648]/80 shadow-xs'
                      : 'bg-[#FBF3E6]/85 text-[#70263A]/85 border-[#A78648]/40 hover:border-[#70263A]/60 hover:text-[#70263A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Two Symmetrical Family Cards (Side by Side on Desktop, Stacked Vertically on Mobile) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSide}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: MOTION_EASINGS.ceremonial }}
            className={`grid gap-6 sm:gap-8 items-stretch ${
              activeSide === 'all' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 max-w-md mx-auto'
            }`}
          >
            {(activeSide === 'all' || activeSide === 'bride') && brideMembers.length > 0 && (
              <FamilyColumnPanel
                heading="Bride's Family"
                members={brideMembers}
                panelIndex={0}
                shouldReduceMotion={!!shouldReduceMotion}
              />
            )}
            {(activeSide === 'all' || activeSide === 'groom') && groomMembers.length > 0 && (
              <FamilyColumnPanel
                heading="Groom's Family"
                members={groomMembers}
                panelIndex={1}
                shouldReduceMotion={!!shouldReduceMotion}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
