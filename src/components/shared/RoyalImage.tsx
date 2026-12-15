'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface RoyalAvatarProps {
  src?: string;
  alt: string;
  fallbackLetter: string;
  className?: string;
  roleTitle?: string;
  shape?: 'circle' | 'arch';
  themeVariant?: 'royal' | 'palace';
}

export function RoyalAvatar({
  src,
  alt,
  fallbackLetter,
  className = 'w-36 h-44 sm:w-44 sm:h-52',
  roleTitle,
  shape = 'arch',
  themeVariant = 'royal',
}: RoyalAvatarProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const showFallback = !src || hasError;

  const shapeClass = shape === 'arch' ? 'rounded-t-full rounded-b-2xl' : 'rounded-full';
  const isRoyal = themeVariant === 'royal';

  return (
    <div
      className={`relative ${shapeClass} p-1.5 shadow-[0_12px_30px_rgba(48,42,42,0.10)] overflow-hidden flex items-center justify-center transition-transform hover:scale-102 ${
        isRoyal
          ? 'border border-[#D4AF37]/80 bg-gradient-to-b from-[#4A0B24] to-[#2B0514]'
          : 'border border-[#E8D8C8] bg-[#FFFBF5]'
      } ${className}`}
    >
      {/* Inner Decorative Hairline */}
      <div className={`absolute inset-1 border ${shapeClass} pointer-events-none z-10 ${
        isRoyal ? 'border-[#F3D794]/30' : 'border-[#E8AC36]/45'
      }`} />

      {!showFallback ? (
        <img
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${shapeClass} transition-all duration-700 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        />
      ) : null}

      {showFallback && (
        <div className={`w-full h-full ${shapeClass} flex flex-col items-center justify-center p-4 text-center select-none ${
          isRoyal
            ? 'bg-gradient-to-b from-[#4A0B24] via-[#38061B] to-[#240310] text-[#FDFBF7]'
            : 'bg-gradient-to-b from-[#FFFBF5] via-[#FFF4E8] to-[#FFF4E8] text-[#302A2A]'
        }`}>
          <span className={`text-4xl sm:text-5xl font-serif font-bold tracking-wider ${
            isRoyal ? 'text-[#F3D794]' : 'text-[#C83252]'
          }`}>
            {fallbackLetter}
          </span>
          {roleTitle && (
            <span className={`text-[9px] uppercase font-serif tracking-[0.2em] mt-2 line-clamp-1 font-semibold ${
              isRoyal ? 'text-[#D4AF37]' : 'text-[#145E5B]'
            }`}>
              {roleTitle}
            </span>
          )}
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
}

export function RoyalGalleryImage({
  src,
  alt,
  caption,
  index,
  onClick,
  themeVariant = 'royal',
}: RoyalGalleryImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const isPalace = themeVariant === 'palace';

  return (
    <div
      onClick={onClick}
      className={`group relative cursor-pointer overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
        isPalace
          ? 'border border-[#E8D8C8] bg-[#FFFBF5] shadow-[0_6px_18px_rgba(48,42,42,0.05)] hover:border-[#C83252]/60'
          : 'border border-[#D4AF37]/50 bg-[#2B0514] shadow-md hover:border-[#D4AF37]'
      }`}
    >
      <div
        className={`aspect-[4/5] w-full overflow-hidden relative flex items-center justify-center ${
          isPalace
            ? 'bg-gradient-to-br from-[#FFFBF5] via-[#FFF4E8] to-[#FFF4E8]'
            : 'bg-gradient-to-br from-[#4A0B24] via-[#5B0E2D] to-[#2B0514]'
        }`}
      >
        {/* If image fails or loading, render refined placeholder card */}
        {hasError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none">
            <div
              className={`w-12 h-12 rounded-full border flex items-center justify-center mb-2 shadow-xs ${
                isPalace
                  ? 'border-[#E8AC36]/70 bg-[#FFFBF5] text-[#C83252]'
                  : 'border-[#D4AF37] bg-[#5B0E2D]/60 text-[#D4AF37]'
              }`}
            >
              <Sparkles className={`w-5 h-5 ${isPalace ? 'text-[#C83252]' : 'text-[#F3D794]'}`} />
            </div>
            <span
              className={`text-xs font-serif uppercase tracking-[0.2em] font-semibold ${
                isPalace ? 'text-[#145E5B]' : 'text-[#D4AF37]'
              }`}
            >
              Moments • {index + 1}
            </span>
            <p
              className={`text-sm font-serif italic mt-1 line-clamp-2 ${
                isPalace ? 'text-[#302A2A]' : 'text-[#FDFBF7]'
              }`}
            >
              {caption || 'A treasured memory in celebration'}
            </p>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Hover Gradient Overlay */}
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left pointer-events-none ${
            isPalace
              ? 'bg-gradient-to-t from-[#145E5B]/90 via-[#145E5B]/35 to-transparent'
              : 'bg-gradient-to-t from-[#1A040D]/90 via-[#4A0B24]/40 to-transparent'
          }`}
        >
          <span
            className={`text-xs font-serif uppercase tracking-wider font-semibold ${
              isPalace ? 'text-[#E8AC36]' : 'text-[#F3D794]'
            }`}
          >
            Photo {index + 1}
          </span>
          {caption && (
            <p className="text-[#FDFBF7] text-sm font-serif line-clamp-2 mt-0.5">
              {caption}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
