'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MOTION_EASINGS } from '@/lib/design-system/motion';
import { CoupleMonogram } from '@/components/shared/CoupleMonogram';
import { WaxSealButton } from '@/components/interactive/opening-envelope/WaxSealButton';
import { parseWeddingDateParts } from '@/lib/date-utils';

interface PalaceOpeningEnvelopeProps {
  sealText?: string;
  weddingTitle: string;
  coupleNames: string;
  eventDate?: string;
  onOpenComplete?: () => void;
}

type EnvelopeState = 'closed' | 'breaking' | 'opening' | 'revealing' | 'dismissed';

export function PalaceOpeningEnvelope({
  sealText = 'S & P',
  weddingTitle,
  coupleNames,
  eventDate = '2027-01-31',
  onOpenComplete,
}: PalaceOpeningEnvelopeProps) {
  const [envelopeState, setEnvelopeState] = useState<EnvelopeState>('closed');
  const shouldReduceMotion = useReducedMotion();
  const dateParts = parseWeddingDateParts(eventDate);

  // If user prefers reduced motion, bypass the opening ceremony automatically
  useEffect(() => {
    if (shouldReduceMotion) {
      onOpenComplete?.();
    }
  }, [shouldReduceMotion, onOpenComplete]);

  // Handle skip action immediately
  const handleSkip = useCallback(() => {
    setEnvelopeState('dismissed');
    onOpenComplete?.();
  }, [onOpenComplete]);

  // Handle seal tap / click sequence
  const handleSealClick = useCallback(() => {
    if (envelopeState !== 'closed') return;

    // State 2: Seal cracks with subtle gold flash
    setEnvelopeState('breaking');

    // State 3: Envelope flap opens upwards
    const timer1 = setTimeout(() => {
      setEnvelopeState('opening');
    }, 450);

    // State 4: Letter progressive reveal
    const timer2 = setTimeout(() => {
      setEnvelopeState('revealing');
    }, 1100);

    // State 5: Smooth exit into the main website
    const timer3 = setTimeout(() => {
      setEnvelopeState('dismissed');
      onOpenComplete?.();
    }, 3600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [envelopeState, onOpenComplete]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSealClick();
    }
  };

  const isFlapOpen = envelopeState === 'opening' || envelopeState === 'revealing';
  const isLetterRevealed = envelopeState === 'revealing';
  const isSealBreaking = envelopeState === 'breaking' || isFlapOpen;

  return (
    <AnimatePresence>
      {envelopeState !== 'dismissed' && !shouldReduceMotion && (
        <motion.div
          key="palace-envelope-modal"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.85, ease: MOTION_EASINGS.ceremonial }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF9F2]/95 px-4 backdrop-blur-md overflow-hidden select-none"
          role="dialog"
          aria-modal="true"
          aria-label="Palace Garden Wedding Invitation Opening Seal"
        >
          {/* Subtle Ambient Gold Ring in Background */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-25">
            <div className="w-[620px] h-[620px] rounded-full border-[8px] border-[#D49E32]/45 border-dashed animate-spin-slow" />
          </div>

          {/* Invitation Envelope Shell */}
          <div className="relative w-full max-w-[340px] sm:max-w-[460px] aspect-[1.38/1] perspective-[1400px]">
            {/* 1. Envelope Back Panel (Sunlit Pearl Ivory) */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FFFFFF] via-[#FFF9F2] to-[#FDF0E6] border border-[#EADBC8] shadow-[0_24px_50px_rgba(140,22,67,0.12)] overflow-visible">
              {/* Subtle Celebration Gold Corner Filigrees */}
              <div className="absolute top-2.5 left-2.5 w-4 h-4 border-t border-l border-[#C8922A]" />
              <div className="absolute top-2.5 right-2.5 w-4 h-4 border-t border-r border-[#C8922A]" />
              <div className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b border-l border-[#C8922A]" />
              <div className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b border-r border-[#C8922A]" />
            </div>

            {/* 2. Royal Parchment Letter (Rising from Inside the Pocket) */}
            <motion.div
              initial={{ y: 0, scale: 0.94 }}
              animate={
                isLetterRevealed
                  ? { y: -75, scale: 1.04 }
                  : isFlapOpen
                  ? { y: -35, scale: 0.98 }
                  : { y: 0, scale: 0.94 }
              }
              transition={{
                duration: 1.15,
                ease: MOTION_EASINGS.ceremonial,
              }}
              className="absolute inset-x-3 sm:inset-x-5 top-3 sm:top-4 bottom-3 sm:bottom-4 rounded-xl bg-[#FFFFFF] border border-[#EADBC8] p-4 sm:p-6 flex flex-col items-center justify-center text-center shadow-[0_16px_36px_rgba(140,22,67,0.12)] z-10 overflow-hidden"
            >
              {/* Ornate Inner Gold Hairline */}
              <div className="absolute inset-2 border border-[#D49E32]/40 rounded-lg pointer-events-none" />

              {/* Custom Couple Monogram Crest in Royal Rani Crimson */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isLetterRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="mb-1"
              >
                <CoupleMonogram
                  tone="raspberry"
                  decorative
                  className="w-8 h-8 sm:w-10 sm:h-10 mx-auto opacity-95"
                />
              </motion.div>

              {/* Step 1: Traditional Invocation */}
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={isLetterRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-[9px] sm:text-[11px] font-serif uppercase tracking-[0.28em] text-[#C8922A] font-semibold"
              >
                || Shree Vitaragaya Namah ||
              </motion.span>

              {/* Step 2: Wedding Title */}
              <motion.h3
                initial={{ opacity: 0, y: 8 }}
                animate={isLetterRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="text-xs sm:text-sm font-serif uppercase tracking-[0.18em] text-[#0E4D45] font-semibold mt-1"
              >
                {weddingTitle}
              </motion.h3>

              {/* Step 3: Grand Couple Names */}
              <motion.h2
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isLetterRevealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-[#8C1643] tracking-wide my-1"
              >
                {coupleNames}
              </motion.h2>

              {/* Step 4: Auspicious Date Hint */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={isLetterRevealed ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.55 }}
                className="text-[10px] sm:text-xs font-serif italic text-[#5E464D] mt-0.5 font-medium"
              >
                {dateParts.monthYear}
              </motion.p>
            </motion.div>

            {/* 3. Envelope Pocket Sides & Bottom (z-20 Over the Letter) */}
            <div className="absolute inset-0 pointer-events-none z-20">
              {/* Left Flap */}
              <div
                className="absolute inset-0 bg-[#FFF9F2] border-l border-[#EADBC8] shadow-sm"
                style={{
                  clipPath: 'polygon(0 0, 0 100%, 50% 50%)',
                }}
              />
              {/* Right Flap */}
              <div
                className="absolute inset-0 bg-[#FDF0E6] border-r border-[#EADBC8] shadow-sm"
                style={{
                  clipPath: 'polygon(100% 0, 100% 100%, 50% 50%)',
                }}
              />
              {/* Bottom Pocket Flap */}
              <div
                className="absolute inset-0 bg-[#FFFFFF] border-b border-[#EADBC8] shadow-md"
                style={{
                  clipPath: 'polygon(0 100%, 100% 100%, 50% 45%)',
                }}
              />
            </div>

            {/* 4. Triangular Top Flap with 3D Flip */}
            <motion.div
              animate={
                isFlapOpen
                  ? { rotateX: 180, zIndex: 5 }
                  : { rotateX: 0, zIndex: 30 }
              }
              transition={{
                duration: 0.85,
                ease: MOTION_EASINGS.ceremonial,
              }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
              }}
              className="absolute inset-x-0 top-0 h-full pointer-events-none"
            >
              <div
                className="w-full h-full bg-[#FFFFFF] border-t border-[#EADBC8] shadow-lg"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 55%)',
                  backfaceVisibility: 'hidden',
                }}
              >
                {/* Celebration Gold Flap Border Line */}
                <div
                  className="w-full h-full border-t border-[#D49E32]/45"
                  style={{ clipPath: 'polygon(5% 5%, 95% 5%, 50% 50%)' }}
                />
              </div>
            </motion.div>

            {/* 5. Central Royal Rani Wax Seal (Interactive Button) */}
            <div className="absolute inset-0 flex items-center justify-center z-40">
              {!isFlapOpen && (
                <WaxSealButton
                  variant="palace"
                  isClosed={envelopeState === 'closed'}
                  isBreaking={isSealBreaking}
                  sealLabel={sealText}
                  ariaLabel="Break seal to open wedding invitation"
                  onClick={handleSealClick}
                  onKeyDown={handleKeyDown}
                />
              )}
            </div>
          </div>

          {/* Accessible View Invitation Button */}
          <button
            onClick={handleSkip}
            className="mt-8 bg-gradient-to-r from-[#B82358] via-[#C92C65] to-[#9E1B4F] hover:brightness-105 text-[#FFFFFF] text-xs font-serif uppercase tracking-[0.2em] font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#B82358] focus:ring-offset-2 focus:ring-offset-[#FFF9F2] px-6 py-2.5 rounded-full cursor-pointer flex items-center gap-1.5 shadow-[0_8px_20px_rgba(184,35,88,0.28)] active:scale-95"
          >
            <span>View Invitation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
