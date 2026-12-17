'use client';

import React, { useState, useEffect, useCallback, useId, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MOTION_EASINGS } from '@/lib/design-system/motion';
import { CoupleMonogram } from '@/components/shared/CoupleMonogram';
import { assetUrl } from '@/lib/utils';

interface PalaceOpeningEnvelopeProps {
  sealText?: string;
  weddingTitle: string;
  coupleNames: string;
  eventDate?: string;
  autoOpenDelayMs?: number;
  onOpenComplete?: () => void;
}

type CurtainState = 'closed' | 'parting' | 'dismissed';

/** Single continuous silky draw curve with zero intermediate stops */
const CURTAIN_DRAW_EASE: [number, number, number, number] = [0.37, 0.02, 0.22, 1];

/**
 * Repeatable subtle darker burgundy floral jacquard damask pattern woven into
 * the #54172C velvet curtain panels with restrained antique-gold seed highlights.
 */
function BurgundyJacquardArtwork({
  side,
  patternId,
}: {
  side: 'left' | 'right';
  patternId: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width="100%"
      height="100%"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
    >
      <defs>
        <pattern
          id={patternId}
          width="190"
          height="220"
          patternUnits="userSpaceOnUse"
          patternTransform={side === 'right' ? 'scale(-1, 1)' : undefined}
        >
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Subtle ogee damask trellis lines */}
            <path
              d="M 95 0 C 138 36, 178 68, 190 110 C 178 152, 138 184, 95 220"
              stroke="#320917"
              strokeOpacity="0.42"
              strokeWidth="1.2"
            />
            <path
              d="M 95 0 C 52 36, 12 68, 0 110 C 12 152, 52 184, 95 220"
              stroke="#320917"
              strokeOpacity="0.42"
              strokeWidth="1.2"
            />
            <path
              d="M 96 2 C 139 38, 178 70, 189 110"
              stroke="#721F37"
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />

            {/* Central woven royal lotus damask medallion */}
            <path
              d="M 95 72 C 106 88, 108 106, 95 124 C 82 106, 84 88, 95 72 Z"
              fill="#350A19"
              fillOpacity="0.42"
              stroke="#721F37"
              strokeOpacity="0.24"
              strokeWidth="0.9"
            />
            <path
              d="M 95 122 C 74 114, 60 100, 62 84 C 76 86, 88 102, 95 122 Z"
              fill="#350A19"
              fillOpacity="0.36"
              stroke="#721F37"
              strokeOpacity="0.2"
              strokeWidth="0.8"
            />
            <path
              d="M 95 122 C 116 114, 130 100, 128 84 C 114 86, 102 102, 95 122 Z"
              fill="#350A19"
              fillOpacity="0.36"
              stroke="#721F37"
              strokeOpacity="0.2"
              strokeWidth="0.8"
            />
            {/* Lower pendant leaves */}
            <path
              d="M 95 124 C 82 134, 78 148, 86 158 C 94 148, 96 136, 95 124 Z"
              fill="#350A19"
              fillOpacity="0.34"
            />
            <path
              d="M 95 124 C 108 134, 112 148, 104 158 C 96 148, 94 136, 95 124 Z"
              fill="#350A19"
              fillOpacity="0.34"
            />

            {/* Corner half-rosette repeats for seamless tile */}
            <path
              d="M 0 88 C 14 96, 18 110, 8 124 C 2 114, 0 102, 0 88 Z"
              fill="#350A19"
              fillOpacity="0.36"
            />
            <path
              d="M 190 88 C 176 96, 172 110, 182 124 C 188 114, 190 102, 190 88 Z"
              fill="#350A19"
              fillOpacity="0.36"
            />

            {/* Quiet antique-gold jacquard filament dots */}
            <circle cx="95" cy="64" r="1.4" fill="#C5A052" fillOpacity="0.18" />
            <circle cx="95" cy="110" r="1.6" fill="#C5A052" fillOpacity="0.16" />
            <circle cx="95" cy="166" r="1.2" fill="#C5A052" fillOpacity="0.15" />
            <circle cx="26" cy="54" r="1.1" fill="#C5A052" fillOpacity="0.12" />
            <circle cx="164" cy="166" r="1.1" fill="#C5A052" fillOpacity="0.12" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/**
 * PalaceOpeningEnvelope — Royal Burgundy Velvet Two-Stage Curtain Opening.
 * Stage 1 displays Deep Burgundy (#54172C) woven floral jacquard velvet curtains
 * with a suspended Champagne Ivory (#FFF6E9) scalloped plaque, Cormorant Garamond,
 * Cinzel & Montserrat typography, Wine Burgundy monogram (#721F37), and smooth
 * curtain parting into the preserved Stage 2 Champagne Silk curtains behind it.
 */
export function PalaceOpeningEnvelope({
  coupleNames,
  autoOpenDelayMs = 12000,
  onOpenComplete,
}: PalaceOpeningEnvelopeProps) {
  const [curtainState, setCurtainState] = useState<CurtainState>('closed');
  const shouldReduceMotion = useReducedMotion();
  const uid = useId().replace(/:/g, '');
  const finishTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoOpenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (finishTimerRef.current) {
      clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
    if (autoOpenTimerRef.current) {
      clearTimeout(autoOpenTimerRef.current);
      autoOpenTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  // Bypass opening curtains cleanly when user prefers reduced motion
  useEffect(() => {
    if (shouldReduceMotion) {
      onOpenComplete?.();
    }
  }, [shouldReduceMotion, onOpenComplete]);

  // Lock page scroll while curtain overlay covers the screen
  useEffect(() => {
    if (curtainState === 'dismissed' || shouldReduceMotion) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [curtainState, shouldReduceMotion]);

  const handleSkip = useCallback(() => {
    if (curtainState === 'dismissed') return;
    clearTimer();
    setCurtainState('dismissed');
    onOpenComplete?.();
  }, [curtainState, clearTimer, onOpenComplete]);

  const handleOpen = useCallback(() => {
    if (curtainState !== 'closed') return;
    clearTimer();
    setCurtainState('parting');

    // Synchronized curtain glide finishes smoothly around 3.0s
    finishTimerRef.current = setTimeout(() => {
      setCurtainState('dismissed');
      onOpenComplete?.();
    }, 3000);
  }, [curtainState, clearTimer, onOpenComplete]);

  // Automatically open the curtain after 12s if the guest hasn't clicked Tap to Open yet
  useEffect(() => {
    if (curtainState !== 'closed' || shouldReduceMotion || autoOpenDelayMs <= 0) {
      return;
    }
    autoOpenTimerRef.current = setTimeout(() => {
      handleOpen();
    }, autoOpenDelayMs);

    return () => {
      if (autoOpenTimerRef.current) {
        clearTimeout(autoOpenTimerRef.current);
        autoOpenTimerRef.current = null;
      }
    };
  }, [curtainState, shouldReduceMotion, autoOpenDelayMs, handleOpen]);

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
          aria-label="Royal Burgundy Wedding Invitation Entrance"
        >
          {/* ==============================================================
              STAGE 2 (Inner Layer - Preserved Unchanged): Champagne Silk Curtains
             ============================================================== */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <motion.div
              initial={{ opacity: 0.55 }}
              animate={isParting ? { opacity: 0 } : { opacity: 0.55 }}
              transition={{
                duration: 2.0,
                delay: isParting ? 0.8 : 0,
                ease: CURTAIN_DRAW_EASE,
              }}
              aria-hidden="true"
              className="absolute inset-0 bg-[#FFF9F2]"
            />

            {/* Left Half of Champagne Satin Curtain */}
            <motion.div
              initial={{ x: '0%', scaleX: 1, skewX: 0, opacity: 1 }}
              animate={
                isParting
                  ? {
                      x: '-104%',
                      scaleX: 0.42,
                      skewX: 2.6,
                      opacity: 0,
                    }
                  : { x: '0%', scaleX: 1, skewX: 0, opacity: 1 }
              }
              transition={
                isParting
                  ? {
                      x: { duration: 2.25, delay: 0.65, ease: CURTAIN_DRAW_EASE },
                      scaleX: { duration: 2.25, delay: 0.65, ease: CURTAIN_DRAW_EASE },
                      skewX: { duration: 2.25, delay: 0.65, ease: CURTAIN_DRAW_EASE },
                      opacity: { duration: 0.65, delay: 2.25, ease: 'easeOut' },
                    }
                  : { duration: 0.2 }
              }
              style={{ transformOrigin: 'top left' }}
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-[calc(50%+1px)] overflow-hidden shadow-[14px_0_40px_rgba(58,35,41,0.18)] will-change-transform"
            >
              <div
                style={{
                  backgroundImage: `url('${assetUrl('/themes/palace-garden/champagne-curtain.webp')}')`,
                  backgroundSize: '200% 100%',
                  backgroundPosition: 'left center',
                  backgroundRepeat: 'no-repeat',
                }}
                className="curtain-portrait-only absolute inset-0"
              />
              <div
                style={{
                  backgroundImage: `url('${assetUrl('/themes/palace-garden/champagne-curtain-desktop.webp')}')`,
                  backgroundSize: '200% 100%',
                  backgroundPosition: 'left center',
                  backgroundRepeat: 'no-repeat',
                }}
                className="curtain-landscape-only absolute inset-0"
              />
              <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-[#3A2329]/12 via-[#FFF9F2]/15 to-transparent" />
            </motion.div>

            {/* Right Half of Champagne Satin Curtain */}
            <motion.div
              initial={{ x: '0%', scaleX: 1, skewX: 0, opacity: 1 }}
              animate={
                isParting
                  ? {
                      x: '104%',
                      scaleX: 0.42,
                      skewX: -2.6,
                      opacity: 0,
                    }
                  : { x: '0%', scaleX: 1, skewX: 0, opacity: 1 }
              }
              transition={
                isParting
                  ? {
                      x: { duration: 2.25, delay: 0.65, ease: CURTAIN_DRAW_EASE },
                      scaleX: { duration: 2.25, delay: 0.65, ease: CURTAIN_DRAW_EASE },
                      skewX: { duration: 2.25, delay: 0.65, ease: CURTAIN_DRAW_EASE },
                      opacity: { duration: 0.65, delay: 2.25, ease: 'easeOut' },
                    }
                  : { duration: 0.2 }
              }
              style={{ transformOrigin: 'top right' }}
              aria-hidden="true"
              className="absolute right-0 top-0 bottom-0 w-[calc(50%+1px)] overflow-hidden shadow-[-14px_0_40px_rgba(58,35,41,0.18)] will-change-transform"
            >
              <div
                style={{
                  backgroundImage: `url('${assetUrl('/themes/palace-garden/champagne-curtain.webp')}')`,
                  backgroundSize: '200% 100%',
                  backgroundPosition: 'right center',
                  backgroundRepeat: 'no-repeat',
                }}
                className="curtain-portrait-only absolute inset-0"
              />
              <div
                style={{
                  backgroundImage: `url('${assetUrl('/themes/palace-garden/champagne-curtain-desktop.webp')}')`,
                  backgroundSize: '200% 100%',
                  backgroundPosition: 'right center',
                  backgroundRepeat: 'no-repeat',
                }}
                className="curtain-landscape-only absolute inset-0"
              />
              <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-[#3A2329]/12 via-[#FFF9F2]/15 to-transparent" />
            </motion.div>

            {/* Portrait Top Crown Pelmet */}
            <motion.div
              initial={{ y: '0%', scaleY: 1, opacity: 1 }}
              animate={
                isParting
                  ? { y: '-104%', scaleY: 0.88, opacity: 0 }
                  : { y: '0%', scaleY: 1, opacity: 1 }
              }
              transition={
                isParting
                  ? {
                      y: { duration: 1.85, delay: 1.0, ease: CURTAIN_DRAW_EASE },
                      scaleY: { duration: 1.85, delay: 1.0, ease: CURTAIN_DRAW_EASE },
                      opacity: { duration: 0.6, delay: 2.25, ease: 'easeOut' },
                    }
                  : { duration: 0.2 }
              }
              style={{ transformOrigin: 'top center' }}
              aria-hidden="true"
              className="curtain-portrait-only absolute top-0 inset-x-0 z-10 pointer-events-none"
            >
              <picture>
                <source
                  media="(orientation: portrait)"
                  srcSet={assetUrl('/themes/palace-garden/champagne-valance.webp')}
                />
                <img
                  src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
                  alt=""
                  className="w-full h-auto max-h-[28dvh] object-cover object-top drop-shadow-[0_12px_26px_rgba(58,35,41,0.22)]"
                />
              </picture>
            </motion.div>
          </div>

          {/* ==============================================================
              STAGE 1 (Outer Layer): Deep Burgundy Velvet Floral Jacquard Curtains
             ============================================================== */}
          {/* Left Burgundy Velvet Curtain */}
          <motion.div
            initial={{ x: '0%', scaleX: 1, skewX: 0 }}
            animate={
              isParting
                ? {
                    x: '-104%',
                    scaleX: 0.4,
                    skewX: 3.0,
                  }
                : { x: '0%', scaleX: 1, skewX: 0 }
            }
            transition={{
              duration: 2.25,
              delay: isParting ? 0.12 : 0,
              ease: CURTAIN_DRAW_EASE,
            }}
            className="absolute left-0 top-0 bottom-0 w-[calc(50%+1px)] overflow-hidden z-20 shadow-[14px_0_44px_rgba(24,4,11,0.55)] will-change-transform"
            style={{
              transformOrigin: 'top left',
              background:
                'repeating-linear-gradient(90deg, #3D0D1D 0px, #54172C 22px, #682038 40px, #471123 64px, #5E1A31 86px, #3D0D1D 108px)',
            }}
          >
            {/* Soft velvet lighting gradient (warm top-center sheen -> shadowed deep edges) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 82% 42%, rgba(255, 246, 233, 0.08) 0%, rgba(24, 5, 12, 0.44) 100%)',
              }}
            />
            <BurgundyJacquardArtwork side="left" patternId={`jacquard-left-${uid}`} />

            {/* Restrained antique-gold inset architectural hairline */}
            <div className="absolute inset-y-4 sm:inset-y-7 left-4 sm:left-8 right-2 border-t border-b border-l border-[#C5A052]/25 pointer-events-none" />
            {/* Deep seam shadow & restrained antique-gold center piping */}
            <div className="absolute right-0 top-0 bottom-0 w-5 bg-gradient-to-l from-[#1C040C]/45 to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-[#C5A052]/80 via-[#E8D4A4] to-[#9E7C38]/80" />
          </motion.div>

          {/* Right Burgundy Velvet Curtain */}
          <motion.div
            initial={{ x: '0%', scaleX: 1, skewX: 0 }}
            animate={
              isParting
                ? {
                    x: '104%',
                    scaleX: 0.4,
                    skewX: -3.0,
                  }
                : { x: '0%', scaleX: 1, skewX: 0 }
            }
            transition={{
              duration: 2.25,
              delay: isParting ? 0.12 : 0,
              ease: CURTAIN_DRAW_EASE,
            }}
            className="absolute right-0 top-0 bottom-0 w-[calc(50%+1px)] overflow-hidden z-20 shadow-[-14px_0_44px_rgba(24,4,11,0.55)] will-change-transform"
            style={{
              transformOrigin: 'top right',
              background:
                'repeating-linear-gradient(90deg, #3D0D1D 0px, #5E1A31 22px, #471123 44px, #682038 68px, #54172C 86px, #3D0D1D 108px)',
            }}
          >
            {/* Soft velvet lighting gradient */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 18% 42%, rgba(255, 246, 233, 0.08) 0%, rgba(24, 5, 12, 0.44) 100%)',
              }}
            />
            <BurgundyJacquardArtwork side="right" patternId={`jacquard-right-${uid}`} />

            {/* Restrained antique-gold inset architectural hairline */}
            <div className="absolute inset-y-4 sm:inset-y-7 right-4 sm:right-8 left-2 border-t border-b border-r border-[#C5A052]/25 pointer-events-none" />
            {/* Deep seam shadow & restrained antique-gold center piping */}
            <div className="absolute left-0 top-0 bottom-0 w-5 bg-gradient-to-r from-[#1C040C]/45 to-transparent pointer-events-none" />
            <div className="absolute left-0 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-[#C5A052]/80 via-[#E8D4A4] to-[#9E7C38]/80" />
          </motion.div>

          {/* ==============================================================
              CENTRAL HANGING CHAMPAGNE IVORY PLAQUE & GOLD CORD (z-30)
             ============================================================== */}
          <div className="relative z-30 w-full h-full flex items-center justify-center px-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 1, scale: 1, y: 0 }}
              animate={
                isParting
                  ? { opacity: 0, scale: 0.92, y: -16 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              transition={{ duration: 0.55, ease: MOTION_EASINGS.ceremonial }}
              className="relative w-full h-full flex items-center justify-center pointer-events-none"
            >
              {/* Pearl-Gold Beaded Hanging Cord from Top Edge behind Crown */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-1/2 -translate-x-1/2 h-1/2 w-[5px] z-0 pointer-events-none"
              >
                <div
                  className="w-full h-full opacity-95 drop-shadow-[0_2px_4px_rgba(18,3,9,0.5)]"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 42% 35%, #FFF8EC 0%, #E8D4A4 45%, #9C762D 100%)',
                    backgroundSize: '5px 7px',
                    backgroundRepeat: 'repeat-y',
                  }}
                />
              </div>

              {/* Scalloped Ornamental Champagne Ivory Plaque (#FFF6E9) */}
              <motion.div
                onClick={handleOpen}
                whileHover={isParting ? undefined : { scale: 1.015 }}
                transition={{ duration: 0.35, ease: MOTION_EASINGS.ceremonial }}
                className="pointer-events-auto relative z-10 w-[min(74vw,48dvh,296px)] aspect-[220/280] flex items-center justify-center cursor-pointer"
              >
                {/* Sculpted Pearl-Gold Crown Finial Sphere */}
                <span
                  aria-hidden="true"
                  className="absolute top-[0.8%] left-1/2 -translate-x-1/2 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border border-[#9E7B34]/70 shadow-[0_2px_6px_rgba(24,4,11,0.45)] z-30"
                  style={{
                    background:
                      'radial-gradient(circle at 35% 30%, #FFFDF8 0%, #F0DFB8 45%, #B89143 100%)',
                  }}
                />

                {/* Soft Warm Halo Behind Plaque */}
                <span
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full bg-[#E8D4A4]/12 blur-2xl"
                />

                {/* Plaque SVG: Champagne Ivory Fill + Paper Grain + #C5A052 Outer & #E8D4A4 Inner Borders */}
                <svg
                  viewBox="0 0 220 280"
                  className="absolute inset-0 w-full h-full drop-shadow-[0_24px_48px_rgba(20,3,9,0.58)]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id={`plaque-ivory-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFF9EF" />
                      <stop offset="55%" stopColor="#FFF6E9" />
                      <stop offset="100%" stopColor="#F8EBDA" />
                    </linearGradient>
                    <linearGradient id={`plaque-gold-outer-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#E8D4A4" />
                      <stop offset="50%" stopColor="#C5A052" />
                      <stop offset="100%" stopColor="#9E7B34" />
                    </linearGradient>
                    {/* Subtle cotton stationery paper texture */}
                    <filter id={`plaque-paper-${uid}`} x="0%" y="0%" width="100%" height="100%">
                      <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.8"
                        numOctaves="3"
                        seed="7"
                        result="noise"
                      />
                      <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0.29  0 0 0 0 0.21  0 0 0 0 0.18  0 0 0 0.045 0"
                      />
                    </filter>
                    <clipPath id={`plaque-clip-${uid}`}>
                      <path d="M 110 8 C 122 8, 128 24, 142 26 C 162 28, 178 44, 180 64 C 182 80, 196 86, 200 104 C 205 124, 196 132, 196 140 C 196 148, 205 156, 200 176 C 196 194, 182 200, 180 216 C 178 236, 162 252, 142 254 C 128 256, 122 272, 110 272 C 98 272, 92 256, 78 254 C 58 252, 42 236, 40 216 C 38 200, 24 194, 20 176 C 15 156, 24 148, 24 140 C 24 132, 15 124, 20 104 C 24 86, 38 80, 40 64 C 42 44, 58 28, 78 26 C 92 24, 98 8, 110 8 Z" />
                    </clipPath>
                  </defs>

                  {/* Champagne Ivory Body with Separate Cotton Paper Grain Overlay */}
                  <g clipPath={`url(#plaque-clip-${uid})`}>
                    <rect
                      x="0"
                      y="0"
                      width="220"
                      height="280"
                      fill={`url(#plaque-ivory-${uid})`}
                    />
                    <rect
                      x="0"
                      y="0"
                      width="220"
                      height="280"
                      filter={`url(#plaque-paper-${uid})`}
                    />
                    {/* Subtle diagonal metallic shimmer sheen */}
                    <rect
                      x="-60"
                      y="-40"
                      width="56"
                      height="360"
                      fill="#E8D4A4"
                      fillOpacity="0.24"
                      className="royal-plaque-shimmer"
                    />
                  </g>

                  {/* Antique-Gold Outer Scalloped Border (#C5A052) */}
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
                    fill="none"
                    stroke={`url(#plaque-gold-outer-${uid})`}
                    strokeWidth="2.2"
                  />

                  {/* Pale-Gold Thin Inner Scalloped Border (#E8D4A4) */}
                  <path
                    d="
                      M 110 18
                      C 120 18, 125 32, 138 34
                      C 155 36, 169 50, 171 67
                      C 173 82, 185 87, 189 104
                      C 193 122, 185 131, 185 140
                      C 185 149, 193 158, 189 176
                      C 185 193, 173 198, 171 213
                      C 169 230, 155 244, 138 246
                      C 125 248, 120 262, 110 262
                      C 100 262, 95 248, 82 246
                      C 65 244, 51 230, 49 213
                      C 47 198, 35 193, 31 176
                      C 27 158, 35 149, 35 140
                      C 35 131, 27 122, 31 104
                      C 35 87, 47 82, 49 67
                      C 51 50, 65 36, 82 34
                      C 95 32, 100 18, 110 18
                      Z
                    "
                    fill="none"
                    stroke="#E8D4A4"
                    strokeOpacity="0.9"
                    strokeWidth="1"
                  />
                </svg>

                {/* Plaque Inner Content Hierarchy (Strictly within 68% inner waist so text stays framed with generous margins) */}
                <div className="relative z-10 w-[68%] flex flex-col items-center justify-center text-center">
                  {/* 1. PS Monogram (#721F37 Wine Burgundy) */}
                  <CoupleMonogram
                    tone="burgundy"
                    decorative
                    className="w-12 h-12 min-[390px]:w-14 min-[390px]:h-14 sm:w-16 sm:h-16 mb-1.5"
                  />

                  {/* Delicate Antique-Gold Lotus Ornament Divider */}
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center gap-1.5 w-full max-w-[115px] sm:max-w-[135px] my-1.5 sm:my-2"
                  >
                    <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#C5A052]/80" />
                    <svg viewBox="0 0 30 18" className="w-6 h-3.5 text-[#C5A052] flex-shrink-0" fill="none">
                      <path
                        d="M15 2 C17.5 6.5, 17.5 11.5, 15 15 C12.5 11.5, 12.5 6.5, 15 2 Z"
                        fill="#FFF6E9"
                        stroke="currentColor"
                        strokeWidth="1.15"
                      />
                      <path
                        d="M15 15 C10.5 13.5, 8 9.5, 9 5.5 C11.5 7, 13.5 11, 15 15 Z"
                        fill="#FFF6E9"
                        stroke="currentColor"
                        strokeWidth="1.05"
                      />
                      <path
                        d="M15 15 C19.5 13.5, 22 9.5, 21 5.5 C18.5 7, 16.5 11, 15 15 Z"
                        fill="#FFF6E9"
                        stroke="currentColor"
                        strokeWidth="1.05"
                      />
                      <path
                        d="M15 15 C9 15, 5 12.5, 4 9.5 C7.5 9.5, 11.5 12, 15 15 Z"
                        stroke="currentColor"
                        strokeWidth="0.95"
                      />
                      <path
                        d="M15 15 C21 15, 25 12.5, 26 9.5 C22.5 9.5, 18.5 12, 15 15 Z"
                        stroke="currentColor"
                        strokeWidth="0.95"
                      />
                    </svg>
                    <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#C5A052]/80" />
                  </div>

                  {/* 3. Couple Names (Cormorant Garamond, #721F37) */}
                  <h2 className="font-cormorant text-[20px] min-[390px]:text-[22px] sm:text-[25px] font-bold text-[#721F37] tracking-wide leading-tight whitespace-nowrap mb-4 sm:mb-5">
                    {coupleNames}
                  </h2>

                  {/* 4. Compact Double-Bezel Engraved Royal Burgundy Pill CTA Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpen();
                    }}
                    onKeyDown={handleKeyDown}
                    disabled={isParting}
                    aria-label={`Open ${coupleNames} wedding invitation`}
                    className="group/cta inline-flex rounded-full p-[1.5px] bg-gradient-to-b from-[#D9BE7E] via-[#B58A3A] to-[#8C6622] shadow-[0_6px_16px_rgba(68,14,31,0.3)] transition-all duration-200 hover:brightness-105 hover:shadow-[0_10px_22px_rgba(68,14,31,0.38)] active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A052] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF6E9]"
                  >
                    <span className="rounded-full p-[1.5px] bg-[#F5E4BE]">
                      <span className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#6E1A32] via-[#4E0D20] to-[#360714] border border-[#C5A052]/80 shadow-[inset_0_1px_1px_rgba(255,246,233,0.22)] px-3.5 min-[390px]:px-4 sm:px-5 py-1 sm:py-1.5 font-montserrat text-[7.5px] min-[390px]:text-[8px] sm:text-[8.5px] font-medium uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[#FFF6E9] whitespace-nowrap">
                        <span>Tap to Open</span>
                        <ArrowRight
                          strokeWidth={1.35}
                          className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#E8D4A4] transition-transform duration-200 group-hover/cta:translate-x-0.5 flex-shrink-0"
                          aria-hidden="true"
                        />
                      </span>
                    </span>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
