'use client';

import React, { useState, useEffect, useCallback, useId } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MOTION_EASINGS } from '@/lib/design-system/motion';
import { CoupleMonogram } from '@/components/shared/CoupleMonogram';

interface PalaceOpeningEnvelopeProps {
  sealText?: string;
  weddingTitle: string;
  coupleNames: string;
  eventDate?: string;
  onOpenComplete?: () => void;
}

type CurtainState = 'closed' | 'parting' | 'dismissed';

/**
 * Repeatable botanical sage-leaf & vine artwork overlaid onto each curtain door,
 * giving the embossed foliage texture seen in the opening gate ceremony.
 */
function BotanicalCurtainPanelArtwork({
  side,
  patternId,
}: {
  side: 'left' | 'right';
  patternId: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id={patternId}
          width="220"
          height="260"
          patternUnits="userSpaceOnUse"
          patternTransform={side === 'right' ? 'scale(-1, 1)' : undefined}
        >
          {/* Soft embossed olive-sage leaves and branching twigs */}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Main sweeping diagonal stem */}
            <path
              d="M 18 250 C 48 190, 96 140, 146 82 C 168 56, 190 32, 212 10"
              stroke="#3F4F32"
              strokeOpacity="0.28"
              strokeWidth="1.6"
            />
            <path
              d="M 19 251 C 49 191, 97 141, 147 83 C 169 57, 191 33, 213 11"
              stroke="#9BAE87"
              strokeOpacity="0.22"
              strokeWidth="1"
            />

            {/* Secondary branching twigs */}
            <path
              d="M 62 192 C 38 164, 24 136, 14 102"
              stroke="#3F4F32"
              strokeOpacity="0.25"
              strokeWidth="1.3"
            />
            <path
              d="M 108 134 C 142 138, 174 152, 204 176"
              stroke="#3F4F32"
              strokeOpacity="0.25"
              strokeWidth="1.3"
            />
            <path
              d="M 148 80 C 122 52, 108 28, 100 6"
              stroke="#3F4F32"
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />

            {/* Sculpted leaf clusters with subtle highlight & shadow fill */}
            <path
              d="M 62 192 C 42 186, 28 198, 26 214 C 44 214, 58 204, 62 192 Z"
              fill="#455537"
              fillOpacity="0.26"
              stroke="#9BAE87"
              strokeOpacity="0.2"
              strokeWidth="0.9"
            />
            <path
              d="M 40 162 C 18 152, 8 164, 6 180 C 24 182, 36 172, 40 162 Z"
              fill="#8DA079"
              fillOpacity="0.18"
              stroke="#38472B"
              strokeOpacity="0.24"
              strokeWidth="0.9"
            />
            <path
              d="M 26 130 C 40 108, 56 106, 68 118 C 52 132, 38 136, 26 130 Z"
              fill="#455537"
              fillOpacity="0.24"
              stroke="#9BAE87"
              strokeOpacity="0.18"
              strokeWidth="0.8"
            />
            <path
              d="M 88 158 C 102 178, 120 182, 134 172 C 122 156, 104 150, 88 158 Z"
              fill="#8DA079"
              fillOpacity="0.18"
              stroke="#38472B"
              strokeOpacity="0.24"
              strokeWidth="0.9"
            />
            <path
              d="M 134 140 C 148 118, 168 114, 182 126 C 166 142, 148 148, 134 140 Z"
              fill="#455537"
              fillOpacity="0.26"
              stroke="#9BAE87"
              strokeOpacity="0.2"
              strokeWidth="0.9"
            />
            <path
              d="M 176 156 C 194 144, 210 150, 214 166 C 198 172, 182 168, 176 156 Z"
              fill="#8DA079"
              fillOpacity="0.16"
              stroke="#38472B"
              strokeOpacity="0.22"
              strokeWidth="0.8"
            />
            <path
              d="M 122 106 C 96 98, 84 82, 86 64 C 106 68, 120 84, 122 106 Z"
              fill="#455537"
              fillOpacity="0.24"
              stroke="#9BAE87"
              strokeOpacity="0.2"
              strokeWidth="0.9"
            />
            <path
              d="M 170 54 C 192 52, 206 64, 208 80 C 188 82, 174 70, 170 54 Z"
              fill="#8DA079"
              fillOpacity="0.18"
              stroke="#38472B"
              strokeOpacity="0.24"
              strokeWidth="0.9"
            />
            <path
              d="M 136 48 C 118 32, 118 14, 130 2 C 144 16, 146 34, 136 48 Z"
              fill="#455537"
              fillOpacity="0.22"
              stroke="#9BAE87"
              strokeOpacity="0.18"
              strokeWidth="0.8"
            />
            {/* Delicate antique-gold botanical berries / buds */}
            <circle cx="75" cy="126" r="2.2" fill="#D49E32" fillOpacity="0.28" />
            <circle cx="164" cy="96" r="2" fill="#D49E32" fillOpacity="0.26" />
            <circle cx="38" cy="76" r="1.8" fill="#D49E32" fillOpacity="0.24" />
            <circle cx="188" cy="212" r="2.2" fill="#D49E32" fillOpacity="0.26" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * PalaceOpeningEnvelope — Grand Botanical Curtain Opening Screen.
 * Replaces the folded envelope with split textured sage-botanical curtain panels,
 * an antique-gold center cord, and a scalloped parchment crest ("TAP TO OPEN")
 * that smoothly parts outward to reveal the live wedding invitation behind it.
 */
export function PalaceOpeningEnvelope({
  sealText = 'S & P',
  coupleNames,
  onOpenComplete,
}: PalaceOpeningEnvelopeProps) {
  const [curtainState, setCurtainState] = useState<CurtainState>('closed');
  const shouldReduceMotion = useReducedMotion();
  const uid = useId().replace(/:/g, '');

  // If user prefers reduced motion, bypass the opening curtain ceremony automatically
  useEffect(() => {
    if (shouldReduceMotion) {
      onOpenComplete?.();
    }
  }, [shouldReduceMotion, onOpenComplete]);

  // Lock background page scroll while curtains are covering the viewport
  useEffect(() => {
    if (curtainState === 'dismissed' || shouldReduceMotion) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [curtainState, shouldReduceMotion]);

  // Dismiss overlay smoothly on skip
  const handleSkip = useCallback(() => {
    if (curtainState === 'dismissed') return;
    setCurtainState('dismissed');
    onOpenComplete?.();
  }, [curtainState, onOpenComplete]);

  // Part botanical doors + inner champagne silk curtains on tap
  const handleOpen = useCallback(() => {
    if (curtainState !== 'closed') return;
    setCurtainState('parting');

    const finishTimer = setTimeout(() => {
      setCurtainState('dismissed');
      onOpenComplete?.();
    }, 1500);

    return () => clearTimeout(finishTimer);
  }, [curtainState, onOpenComplete]);

  // Keyboard support (Enter/Space opens curtains, Escape skips)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      handleSkip();
    }
  };

  const isParting = curtainState === 'parting';

  return (
    <AnimatePresence>
      {curtainState !== 'dismissed' && !shouldReduceMotion && (
        <motion.div
          key="palace-curtain-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: MOTION_EASINGS.ceremonial }}
          className="fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden select-none"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Grand Curtain Entrance"
        >
          {/* LAYER 1 (Inner): Soft Sunlit Champagne-Gold Silk Pleat Drapes */}
          <motion.div
            initial={{ x: '0%' }}
            animate={isParting ? { x: '-104%' } : { x: '0%' }}
            transition={{
              duration: 1.3,
              delay: isParting ? 0.14 : 0,
              ease: MOTION_EASINGS.ceremonial,
            }}
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-1/2 pointer-events-none shadow-[16px_0_40px_rgba(58,35,41,0.18)]"
            style={{
              background:
                'repeating-linear-gradient(90deg, #F6EAD8 0%, #EFE0C9 7%, #FAF1E4 13%, #E9D6BB 20%)',
            }}
          >
            <div className="absolute right-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#D49E32] via-[#F3D37A] to-[#C8922A] opacity-80" />
          </motion.div>

          <motion.div
            initial={{ x: '0%' }}
            animate={isParting ? { x: '104%' } : { x: '0%' }}
            transition={{
              duration: 1.3,
              delay: isParting ? 0.14 : 0,
              ease: MOTION_EASINGS.ceremonial,
            }}
            aria-hidden="true"
            className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none shadow-[-16px_0_40px_rgba(58,35,41,0.18)]"
            style={{
              background:
                'repeating-linear-gradient(90deg, #E9D6BB 0%, #FAF1E4 7%, #EFE0C9 13%, #F6EAD8 20%)',
            }}
          >
            <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#D49E32] via-[#F3D37A] to-[#C8922A] opacity-80" />
          </motion.div>

          {/* LAYER 2 (Outer): Textured Sage-Olive Botanical Silk Curtain Panels */}
          {/* Left Panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={isParting ? { x: '-104%' } : { x: '0%' }}
            transition={{
              duration: 1.15,
              ease: MOTION_EASINGS.ceremonial,
            }}
            className="absolute left-0 top-0 bottom-0 w-1/2 overflow-hidden z-10 shadow-[8px_0_32px_rgba(24,33,19,0.32)]"
            style={{
              background:
                'repeating-linear-gradient(90deg, #526344 0%, #637552 9%, #70835F 16%, #576948 25%, #687A57 34%)',
            }}
          >
            {/* Subtle vertical sheen overlay for silk depth */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 75% 45%, rgba(255, 249, 242, 0.12) 0%, rgba(28, 38, 22, 0.24) 100%)',
              }}
            />
            <BotanicalCurtainPanelArtwork side="left" patternId={`leaf-left-${uid}`} />

            {/* Subtle inset antique-gold architectural border */}
            <div className="absolute inset-y-4 left-4 right-2 border-t border-b border-l border-[#D49E32]/25 pointer-events-none" />
            {/* Center seam antique-gold piping */}
            <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#C8922A] via-[#F3D37A] to-[#A9781D]" />
          </motion.div>

          {/* Right Panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={isParting ? { x: '104%' } : { x: '0%' }}
            transition={{
              duration: 1.15,
              ease: MOTION_EASINGS.ceremonial,
            }}
            className="absolute right-0 top-0 bottom-0 w-1/2 overflow-hidden z-10 shadow-[-8px_0_32px_rgba(24,33,19,0.32)]"
            style={{
              background:
                'repeating-linear-gradient(90deg, #687A57 0%, #576948 9%, #70835F 16%, #637552 25%, #526344 34%)',
            }}
          >
            {/* Subtle vertical sheen overlay for silk depth */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 25% 45%, rgba(255, 249, 242, 0.12) 0%, rgba(28, 38, 22, 0.24) 100%)',
              }}
            />
            <BotanicalCurtainPanelArtwork side="right" patternId={`leaf-right-${uid}`} />

            {/* Subtle inset antique-gold architectural border */}
            <div className="absolute inset-y-4 right-4 left-2 border-t border-b border-r border-[#D49E32]/25 pointer-events-none" />
            {/* Center seam antique-gold piping */}
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#C8922A] via-[#F3D37A] to-[#A9781D]" />
          </motion.div>

          {/* LAYER 3: Top-Center Hanging Gold Cord & Scalloped Crest ("TAP TO OPEN") */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={
              isParting
                ? { opacity: 0, scale: 0.9, y: -12 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.35, ease: MOTION_EASINGS.ceremonial }}
            className="relative z-20 w-full h-full flex items-center justify-center px-4 pointer-events-none"
          >
            {/* Braided Vertical Antique-Gold Hanging Cord from Top Seam to Crest Crown */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-1/2 -translate-x-1/2 h-[calc(50%-105px)] sm:h-[calc(50%-126px)] w-[3px] flex flex-col items-center z-0 pointer-events-none"
            >
              <div
                className="w-full h-full rounded-full shadow-[0_0_8px_rgba(0,0,0,0.35)]"
                style={{
                  background:
                    'repeating-linear-gradient(180deg, #EED07C 0px, #B88322 4px, #8F6314 8px)',
                }}
              />
              {/* Small gold eyelet bead joining cord cleanly to crest crown */}
              <div className="w-2.5 h-2.5 -mt-1.5 rounded-full bg-gradient-to-br from-[#F3D37A] to-[#9E6E15] border border-[#FFF9F2]/60 shadow-sm flex-shrink-0" />
            </div>

            {/* Interactive Scalloped Parchment Medallion Button (Exact Vertical Center) */}
            <motion.button
              type="button"
              onClick={handleOpen}
              onKeyDown={handleKeyDown}
              disabled={isParting}
              whileHover={{ scale: 1.035 }}
              whileTap={{ scale: 0.97 }}
              aria-label={`Open ${coupleNames} wedding invitation (${sealText})`}
              className="pointer-events-auto relative z-10 w-[176px] h-[226px] sm:w-[210px] sm:h-[270px] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D37A] focus-visible:ring-offset-4 focus-visible:ring-offset-[#576948] rounded-full group"
            >
              {/* Subtle Radial Halo Behind Crest */}
              <span
                aria-hidden="true"
                className="absolute inset-3 rounded-full bg-[#FFF9F2]/15 blur-xl group-hover:bg-[#F3D37A]/25 transition-colors"
              />

              {/* Ornate Scalloped Baroque Medallion SVG */}
              <svg
                viewBox="0 0 220 280"
                className="absolute inset-0 w-full h-full drop-shadow-[0_20px_38px_rgba(20,30,15,0.45)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`crest-fill-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFFDF9" />
                    <stop offset="52%" stopColor="#FAF0E2" />
                    <stop offset="100%" stopColor="#F2E2CC" />
                  </linearGradient>
                  <linearGradient id={`crest-gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E6C265" />
                    <stop offset="50%" stopColor="#C8922A" />
                    <stop offset="100%" stopColor="#9A6C17" />
                  </linearGradient>
                </defs>

                {/* Outer Scalloped Silhouette */}
                <path
                  d="
                    M 110 8
                    C 122 8, 128 24, 142 26
                    C 162 28, 178 44, 180 64
                    C 182 80, 196 86, 200 104
                    C 205 124, 196 132, 196 140
                    C 196 148, 205 156, 200 176
                    C 196 194, 182 200, 180 216
                    C 178 236, 162 252, 142 254
                    C 128 256, 122 272, 110 272
                    C 98 272, 92 256, 78 254
                    C 58 252, 42 236, 40 216
                    C 38 200, 24 194, 20 176
                    C 15 156, 24 148, 24 140
                    C 24 132, 15 124, 20 104
                    C 24 86, 38 80, 40 64
                    C 42 44, 58 28, 78 26
                    C 92 24, 98 8, 110 8
                    Z
                  "
                  fill={`url(#crest-fill-${uid})`}
                  stroke={`url(#crest-gold-${uid})`}
                  strokeWidth="2.4"
                />

                {/* Inner Delicate Filigree Border */}
                <path
                  d="
                    M 110 20
                    C 120 20, 125 33, 137 35
                    C 154 37, 168 51, 170 68
                    C 171 82, 184 87, 187 104
                    C 191 121, 183 130, 183 140
                    C 183 150, 191 159, 187 176
                    C 184 193, 171 198, 170 212
                    C 168 229, 154 243, 137 245
                    C 125 247, 120 260, 110 260
                    C 100 260, 95 247, 83 245
                    C 66 243, 52 229, 50 212
                    C 49 198, 36 193, 33 176
                    C 29 159, 37 150, 37 140
                    C 37 130, 29 121, 33 104
                    C 36 87, 49 82, 50 68
                    C 52 51, 66 37, 83 35
                    C 95 33, 100 20, 110 20
                    Z
                  "
                  fill="none"
                  stroke="#C8922A"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                />
              </svg>

              {/* Center Crest Content (Monogram + TAP TO OPEN + Seal Label) */}
              <span className="relative z-10 flex flex-col items-center justify-center text-center px-4">
                {/* Tiny P&S Monogram Emblem */}
                <CoupleMonogram
                  tone="raspberry"
                  decorative
                  className="w-7 h-7 sm:w-8 sm:h-8 mb-1.5 opacity-90"
                />

                {/* Subtle Gold Hairline */}
                <span
                  aria-hidden="true"
                  className="w-8 h-px bg-[#C8922A]/55 mb-2"
                />

                {/* Primary Prompt */}
                <span className="font-serif text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#3A2329] leading-snug">
                  Tap to Open
                </span>

                {/* Subtle Monogram / Seal Text Hint */}
                <span className="font-serif italic text-[10px] sm:text-[11px] text-[#B88322] mt-1 tracking-wide">
                  {sealText}
                </span>
              </span>
            </motion.button>

            {/* Accessible Enter / Skip Button Anchored Cleanly Near Bottom */}
            <button
              type="button"
              onClick={handleSkip}
              style={{
                bottom: 'max(1.75rem, env(safe-area-inset-bottom, 1.75rem))',
              }}
              className="pointer-events-auto absolute left-1/2 -translate-x-1/2 bg-[#FFF9F2]/92 hover:bg-[#FFFFFF] text-[#3A2329] border border-[#D49E32]/70 text-[11px] sm:text-xs font-serif uppercase tracking-[0.2em] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D37A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#576948] px-5 py-2 rounded-full cursor-pointer flex items-center gap-1.5 shadow-[0_8px_22px_rgba(20,30,15,0.28)] active:scale-95 whitespace-nowrap"
            >
              <span>Enter Invitation</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B82358]" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
