'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import type { PublicFamilyMember } from '@/modules/publishing/domain/public-snapshot.schema';
import { SectionDivider } from '../components/SectionDivider';
import { MOTION_EASINGS, getHeadingVariants } from '@/lib/design-system/motion';

interface PalaceFamilySectionProps {
  family: PublicFamilyMember[];
}

export function PalaceFamilySection({ family }: PalaceFamilySectionProps) {
  const [activeSide, setActiveSide] = useState<'all' | 'bride' | 'groom'>('all');
  const shouldReduceMotion = useReducedMotion();

  const filteredMembers =
    activeSide === 'all'
      ? family
      : family.filter((member) => member.side === activeSide);

  return (
    <section className="py-14 sm:py-20 px-4 md:px-8 max-w-5xl mx-auto">
      {/* Section Heading */}
      <motion.div
        className="text-center mb-10 sm:mb-14"
        variants={getHeadingVariants(!!shouldReduceMotion)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <span className="text-[#B82358] text-xs font-serif uppercase tracking-[0.3em] font-semibold">
          With Gratitude
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#8C1643] font-medium mt-1">
          The Families
        </h2>
        <SectionDivider />

        {/* Filter Pills (Vibrant Royal Rani for Active State) */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            onClick={() => setActiveSide('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-serif uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              activeSide === 'all'
                ? 'bg-gradient-to-r from-[#C92C65] to-[#B82358] text-[#FFFFFF] shadow-[0_4px_14px_rgba(184,35,88,0.28)]'
                : 'bg-[#FFFFFF] text-[#4F383F] hover:border-[#B82358]/50 hover:text-[#8C1643] border border-[#EADBC8]'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setActiveSide('bride')}
            className={`px-4 py-1.5 rounded-full text-xs font-serif uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              activeSide === 'bride'
                ? 'bg-gradient-to-r from-[#C92C65] to-[#B82358] text-[#FFFFFF] shadow-[0_4px_14px_rgba(184,35,88,0.28)]'
                : 'bg-[#FFFFFF] text-[#4F383F] hover:border-[#B82358]/50 hover:text-[#8C1643] border border-[#EADBC8]'
            }`}
          >
            Bride&apos;s Side
          </button>
          <button
            onClick={() => setActiveSide('groom')}
            className={`px-4 py-1.5 rounded-full text-xs font-serif uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              activeSide === 'groom'
                ? 'bg-gradient-to-r from-[#C92C65] to-[#B82358] text-[#FFFFFF] shadow-[0_4px_14px_rgba(184,35,88,0.28)]'
                : 'bg-[#FFFFFF] text-[#4F383F] hover:border-[#B82358]/50 hover:text-[#8C1643] border border-[#EADBC8]'
            }`}
          >
            Groom&apos;s Side
          </button>
        </div>
      </motion.div>

      {/* Family Cards Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredMembers.map((member, idx) => (
            <motion.div
              layout
              key={member.name + member.relation + idx}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.45,
                ease: MOTION_EASINGS.ceremonial,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -4, transition: { duration: 0.22 } }}
              className="p-6 sm:p-7 rounded-2xl bg-[#FFFFFF] border border-[#EADBC8] shadow-[0_6px_20px_rgba(58,35,41,0.05)] hover:shadow-[0_12px_30px_rgba(140,22,67,0.09)] flex flex-col justify-between transition-shadow relative overflow-hidden"
            >
              {/* Subtle Celebration Gold corner hairlines */}
              <div className="absolute top-0 right-0 w-7 h-7 pointer-events-none opacity-55 border-t border-r border-[#C8922A] rounded-tr-2xl" />
              <div className="absolute bottom-0 left-0 w-7 h-7 pointer-events-none opacity-55 border-b border-l border-[#C8922A] rounded-bl-2xl" />

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs uppercase tracking-widest text-[#0E4D45] font-serif font-bold">
                    {member.relation}
                  </span>
                  <span
                    className={`text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FDF3EA] border border-[#EADBC8] font-serif font-semibold ${
                      member.side === 'bride' ? 'text-[#B82358]' : 'text-[#0E4D45]'
                    }`}
                  >
                    {member.side === 'bride' ? "Bride's Side" : "Groom's Side"}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#8C1643]">
                  {member.name}
                </h3>
                {member.blessingMessage && (
                  <p className="text-sm font-serif italic text-[#4F383F] mt-3 leading-relaxed">
                    &ldquo;{member.blessingMessage}&rdquo;
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
