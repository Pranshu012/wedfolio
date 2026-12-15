'use client';

import React from 'react';
import { motion } from 'motion/react';
import { CoupleMonogram } from '@/components/shared/CoupleMonogram';
import { cn } from '@/lib/utils';

interface WaxSealButtonProps {
  variant?: 'palace' | 'royal';
  isClosed: boolean;
  isBreaking: boolean;
  sealLabel?: string;
  ariaLabel: string;
  onClick: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}

const SEAL_THEME = {
  palace: {
    focusRing: 'focus:ring-[#C83252]/45',
    glowBg: 'bg-[#EF654A]/35',
    outerRim: 'from-[#F4C860] via-[#E8AC36] to-[#C98D1F]',
    waxBody: 'from-[#D93D5E] via-[#C83252] to-[#A4223F] border-[#FFFBF5]/85',
    flashBg: 'bg-[#FFF4E8]',
    captionColor: 'text-[#FFF4E8]',
    monogramTone: 'ivory' as const,
  },
  royal: {
    focusRing: 'focus:ring-[#D4AF37]/60',
    glowBg: 'bg-[#D4AF37]/40',
    outerRim: 'from-[#E2B755] via-[#C9972C] to-[#8C6212]',
    waxBody: 'from-[#7D1236] to-[#420A20] border-[#F3D794]',
    flashBg: 'bg-[#F3D794]',
    captionColor: 'text-[#F3D794]',
    monogramTone: 'gold' as const,
  },
} as const;

/**
 * Interactive circular wax seal with seamless closed rendering (eliminating seam offsets)
 * and symmetrical left/right splitting motion when cracked open.
 */
export function WaxSealButton({
  variant = 'palace',
  isClosed,
  isBreaking,
  sealLabel = 'Shreya & Pranshu',
  ariaLabel,
  onClick,
  onKeyDown,
}: WaxSealButtonProps) {
  const palette = SEAL_THEME[variant];

  const renderSealFace = (breaking: boolean) => (
    <div
      className={cn(
        'w-full h-full rounded-full bg-gradient-to-br p-[3px] shadow-2xl',
        palette.outerRim
      )}
    >
      <div
        className={cn(
          'w-full h-full rounded-full bg-gradient-to-br border-[1.5px] flex flex-col items-center justify-center text-center shadow-inner relative px-2 py-1.5',
          palette.waxBody
        )}
      >
        {breaking && (
          <div className={cn('absolute inset-0 rounded-full opacity-80 animate-ping', palette.flashBg)} />
        )}
        <CoupleMonogram
          tone={palette.monogramTone}
          alt={sealLabel}
          decorative={breaking}
          className="w-11 h-11 sm:w-13 sm:h-13 drop-shadow-[0_1px_2px_rgba(48,42,42,0.3)]"
        />
        <span
          className={cn(
            'text-[7px] sm:text-[8px] font-serif uppercase tracking-[0.18em] leading-none mt-0.5',
            palette.captionColor
          )}
        >
          {breaking ? 'Opening' : 'Tap To Open'}
        </span>
      </div>
    </div>
  );

  return (
    <button
      type="button"
      onClick={onClick}
      onKeyDown={onKeyDown}
      aria-label={ariaLabel}
      className={cn(
        'relative group cursor-pointer focus:outline-none focus:ring-4 rounded-full select-none touch-manipulation',
        palette.focusRing
      )}
    >
      {/* Subtle gold glow pulse while sealed */}
      {isClosed && (
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.55, 0.15, 0.55],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.2,
            ease: 'easeInOut',
          }}
          className={cn('absolute inset-0 rounded-full blur-md pointer-events-none', palette.glowBg)}
        />
      )}

      <div
        className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center transition-transform group-hover:scale-105 active:scale-95"
        data-seal-label={sealLabel}
      >
        {!isBreaking ? (
          <div className="absolute inset-0">{renderSealFace(false)}</div>
        ) : (
          <>
            <motion.div
              initial={{ x: 0, rotate: 0, opacity: 1, scale: 1 }}
              animate={{ x: -28, rotate: -16, opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              style={{ clipPath: 'inset(0 50% 0 0)' }}
              className="absolute inset-0"
            >
              {renderSealFace(true)}
            </motion.div>

            <motion.div
              initial={{ x: 0, rotate: 0, opacity: 1, scale: 1 }}
              animate={{ x: 28, rotate: 16, opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              style={{ clipPath: 'inset(0 0 0 50%)' }}
              className="absolute inset-0"
            >
              {renderSealFace(true)}
            </motion.div>
          </>
        )}
      </div>
    </button>
  );
}
