'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { assetUrl } from '@/lib/utils';
import { MOTION_EASINGS } from '@/lib/design-system/motion';

interface RoyalAvatarProps {
  src?: string;
  alt: string;
  fallbackLetter: string;
  className?: string;
  roleTitle?: string;
  shape?: 'circle' | 'arch';
  themeVariant?: 'royal' | 'palace';
  animatePortrait?: boolean;
  animationDelay?: number;
}

function resolveMediaSrc(src?: string): string | undefined {
  if (!src) return undefined;
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) {
    return src;
  }
  return assetUrl(src);
}

export function RoyalAvatar({
  src,
  alt,
  fallbackLetter,
  className = 'w-44 h-56 sm:w-52 sm:h-64',
  roleTitle,
  shape = 'arch',
  themeVariant = 'royal',
  animatePortrait = false,
  animationDelay = 0,
}: RoyalAvatarProps) {
  const [hasError, setHasError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const resolvedSrc = resolveMediaSrc(src);
  const showFallback = !resolvedSrc || hasError;

  const shapeClass = shape === 'arch' ? 'rounded-t-full rounded-b-xl' : 'rounded-full';
  const isRoyal = themeVariant === 'royal';

  return (
    <div
      className={`group relative ${shapeClass} p-1.5 overflow-hidden flex items-center justify-center transition-all duration-500 ${
        isRoyal
          ? 'border border-[#D4AF37]/80 bg-gradient-to-b from-[#4A0B24] to-[#2B0514] shadow-lg'
          : 'border border-[#C5A052]/80 bg-[#FFFDF9] shadow-[0_14px_34px_rgba(84,23,44,0.09)] hover:shadow-[0_18px_42px_rgba(84,23,44,0.14)]'
      } ${className}`}
    >
      {/* Inner Delicate Gold Filigree Frame */}
      <div
        className={`absolute inset-1.5 border ${shapeClass} pointer-events-none z-10 ${
          isRoyal ? 'border-[#F3D794]/30' : 'border-[#E8D4A4]/90'
        }`}
      />

      {!showFallback ? (
        animatePortrait && !shouldReduceMotion ? (
          <motion.img
            src={resolvedSrc}
            alt={alt}
            onError={() => setHasError(true)}
            animate={{
              scale: [1, 1.055, 1],
              y: [0, -3, 0],
            }}
            transition={{
              duration: 7.5,
              delay: animationDelay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`w-full h-full object-cover object-top ${shapeClass} opacity-100 will-change-transform`}
          />
        ) : (
          <img
            src={resolvedSrc}
            alt={alt}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover object-top ${shapeClass} transition-transform duration-700 group-hover:scale-[1.03] opacity-100`}
          />
        )
      ) : null}

      {showFallback && (
        <div
          className={`w-full h-full ${shapeClass} flex flex-col items-center justify-center p-4 text-center select-none ${
            isRoyal
              ? 'bg-gradient-to-b from-[#4A0B24] via-[#38061B] to-[#240310] text-[#FDFBF7]'
              : 'bg-gradient-to-b from-[#FFFDF9] via-[#FFF6E9] to-[#EDE0CE] text-[#721F37]'
          }`}
        >
          <div
            aria-hidden="true"
            className={`w-8 h-px mb-3 ${isRoyal ? 'bg-[#D4AF37]/60' : 'bg-[#C5A052]/65'}`}
          />
          <span
            className={`text-5xl sm:text-6xl font-cormorant font-semibold tracking-wider ${
              isRoyal ? 'text-[#F3D794]' : 'text-[#721F37]'
            }`}
          >
            {fallbackLetter}
          </span>
          {roleTitle && (
            <span
              className={`text-[9px] uppercase font-cinzel tracking-[0.22em] mt-2 line-clamp-1 font-semibold ${
                isRoyal ? 'text-[#D4AF37]' : 'text-[#A17C43]'
              }`}
            >
              {roleTitle}
            </span>
          )}
          <div
            aria-hidden="true"
            className={`w-8 h-px mt-3 ${isRoyal ? 'bg-[#D4AF37]/60' : 'bg-[#C5A052]/65'}`}
          />
        </div>
      )}
    </div>
  );
}

interface RoyalGalleryImageProps {
  src: string;
  alt: string;
  caption?: string;
  index: number;
  onClick?: () => void;
  themeVariant?: 'royal' | 'palace';
  className?: string;
  frameClassName?: string;
}

export function RoyalGalleryImage({
  src,
  alt,
  caption,
  index,
  onClick,
  themeVariant = 'royal',
  className = '',
  frameClassName = 'aspect-[4/5]',
}: RoyalGalleryImageProps) {
  const [hasError, setHasError] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const isPalace = themeVariant === 'palace';
  const resolvedSrc = resolveMediaSrc(src) || src;

  const romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  const numeral = romanNumerals[index] || String(index + 1);

  return (
    <motion.figure
      onClick={onClick}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.6,
        delay: shouldReduceMotion ? 0 : (index % 4) * 0.08,
        ease: MOTION_EASINGS.ceremonial,
      }}
      className={`group relative flex flex-col cursor-pointer overflow-hidden rounded-xl transition-all duration-300 ${
        isPalace
          ? 'border border-[#C5A052]/65 bg-[#FFFDF9] p-2 shadow-[0_10px_28px_rgba(84,23,44,0.06)] hover:border-[#C5A052] hover:shadow-[0_16px_36px_rgba(84,23,44,0.12)]'
          : 'border border-[#D4AF37]/50 bg-[#2B0514] shadow-md hover:border-[#D4AF37]'
      } ${className}`}
    >
      <div
        className={`w-full overflow-hidden relative flex items-center justify-center rounded-lg ${frameClassName} ${
          isPalace
            ? 'bg-gradient-to-br from-[#FFFDF9] via-[#FFF6E9] to-[#EDE0CE] border border-[#E8D4A4]/60'
            : 'bg-gradient-to-br from-[#4A0B24] via-[#5B0E2D] to-[#2B0514]'
        }`}
      >
        {hasError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none">
            <div
              className={`w-11 h-11 rounded-full border flex items-center justify-center mb-3 ${
                isPalace
                  ? 'border-[#C5A052]/70 bg-[#FFF6E9] text-[#721F37]'
                  : 'border-[#D4AF37] bg-[#5B0E2D]/60 text-[#D4AF37]'
              }`}
            >
              <span className="font-cinzel text-xs font-semibold tracking-wider">{numeral}</span>
            </div>
            <span
              className={`text-[10px] font-cinzel uppercase tracking-[0.24em] font-semibold ${
                isPalace ? 'text-[#A17C43]' : 'text-[#D4AF37]'
              }`}
            >
              Chapter {numeral}
            </span>
            {caption && (
              <p
                className={`text-sm sm:text-base font-cormorant italic mt-1.5 line-clamp-2 max-w-[200px] ${
                  isPalace ? 'text-[#721F37]' : 'text-[#FDFBF7]'
                }`}
              >
                {caption}
              </p>
            )}
          </div>
        ) : (
          <img
            src={resolvedSrc}
            alt={alt}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] opacity-100"
          />
        )}

        {/* Subtle Hover Tint Overlay on Loaded Images */}
        {!hasError && (
          <div
            className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${
              isPalace
                ? 'bg-gradient-to-t from-[#54172C]/45 via-transparent to-transparent'
                : 'bg-gradient-to-t from-[#1A040D]/75 via-transparent to-transparent'
            }`}
          />
        )}
      </div>

      {/* Editorial Caption Under Photograph */}
      {isPalace ? (
        caption && (
          <figcaption className="px-2 pt-2.5 pb-1 flex items-center justify-between gap-2 text-left">
            <span className="font-cormorant italic text-sm sm:text-[15px] text-[#49352E] line-clamp-1">
              {caption}
            </span>
            <span className="font-cinzel text-[9px] tracking-[0.2em] text-[#A17C43] uppercase flex-shrink-0">
              {numeral}
            </span>
          </figcaption>
        )
      ) : (
        caption && (
          <div className="absolute inset-x-0 bottom-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 text-left pointer-events-none">
            <span className="text-xs font-serif uppercase tracking-wider font-semibold text-[#F3D794]">
              Photo {index + 1}
            </span>
            <p className="text-[#FDFBF7] text-sm font-serif line-clamp-2 mt-0.5">{caption}</p>
          </div>
        )
      )}
    </motion.figure>
  );
}
