'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import type { PublicFamilyMember } from '@/modules/publishing/domain/public-snapshot.schema';
import { SectionDivider } from '../components/SectionDivider';
import { CornerFloralMotif, RoyalPaperTexture } from '../components/RoyalArchMotifs';
import { MOTION_EASINGS, getHeadingVariants } from '@/lib/design-system/motion';

interface PalaceFamilySectionProps {
  family: PublicFamilyMember[];
}

function isParentRelation(relation: string): boolean {
  const lower = relation.toLowerCase();
  return lower.includes('parent') || lower.includes('mother') || lower.includes('father');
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
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.65,
        delay: shouldReduceMotion ? 0 : panelIndex * 0.1,
        ease: MOTION_EASINGS.ceremonial,
      }}
      className="relative p-7 sm:p-10 rounded-xl bg-[#FFF6E9] border border-[#C5A052]/65 shadow-[0_14px_34px_rgba(73,53,46,0.08)] overflow-hidden"
    >
      {/* Inner Pale-Gold Hairline & Delicate Corner Motifs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 border border-[#E8D4A4]/75 rounded-lg"
      />
      <CornerFloralMotif className="absolute top-3 left-3 w-8 h-8 opacity-75" />
      <CornerFloralMotif className="absolute top-3 right-3 w-8 h-8 opacity-75" flip />

      <div className="relative z-10 text-center">
        <span className="font-cinzel text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#A17C43] font-semibold">
          With Blessings Of
        </span>
        <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#721F37] mt-1">
          {heading}
        </h3>
        <div
          aria-hidden="true"
          className="w-16 h-px bg-gradient-to-r from-transparent via-[#C5A052]/75 to-transparent mx-auto my-5"
        />

        <div className="space-y-6">
          {sortedMembers.map((member, idx) => {
            const isParent = isParentRelation(member.relation);
            return (
              <motion.div
                key={member.name + member.relation + idx}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.48,
                  delay: shouldReduceMotion ? 0 : 0.08 + idx * 0.07,
                  ease: MOTION_EASINGS.ceremonial,
                }}
                className="flex flex-col items-center"
              >
                {idx > 0 && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center gap-2.5 w-32 mb-5 opacity-75"
                  >
                    <span className="flex-1 h-px bg-[#C5A052]/45" />
                    <span className="text-[9px] text-[#C5A052]">✦</span>
                    <span className="flex-1 h-px bg-[#C5A052]/45" />
                  </div>
                )}

                <span
                  className={`font-montserrat uppercase tracking-[0.2em] ${
                    isParent
                      ? 'text-[9.5px] sm:text-[10px] text-[#A17C43] font-semibold'
                      : 'text-[8.5px] sm:text-[9.5px] text-[#49352E]/80 font-medium'
                  }`}
                >
                  {member.relation}
                </span>

                <p
                  className={`font-cormorant tracking-wide mt-1 ${
                    isParent
                      ? 'text-2xl sm:text-[27px] font-bold text-[#54172C] leading-snug'
                      : 'text-xl sm:text-2xl font-semibold text-[#721F37] leading-snug'
                  }`}
                >
                  {member.name}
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
    <section className="relative py-20 sm:py-24 px-4 md:px-8 bg-[#EDE0CE] border-t border-[#C5A052]/35 overflow-hidden">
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
          <span className="font-cinzel text-[11px] uppercase tracking-[0.3em] text-[#A17C43] font-semibold">
            With Gratitude
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-cormorant text-[#54172C] font-semibold mt-1.5">
            The Families
          </h2>
          <SectionDivider />

          {/* Preserved Interactive Filter Controls in Royal Burgundy & Antique Gold */}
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
                  className={`px-4 py-1.5 rounded-full font-montserrat text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-semibold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#54172C] text-[#FFF6E9] border-[#C5A052]/80 shadow-[0_6px_16px_rgba(84,23,44,0.24)]'
                      : 'bg-[#FFF6E9]/85 text-[#49352E] border-[#C5A052]/45 hover:border-[#721F37]/60 hover:text-[#721F37]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Two Symmetrical Royal Family Columns */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSide}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: MOTION_EASINGS.ceremonial }}
            className={`grid gap-6 sm:gap-8 ${
              activeSide === 'all' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 max-w-xl mx-auto'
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
