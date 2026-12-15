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
      className={`relative ${shapeClass} p-1.5 shadow-[0_12px_30px_rgba(140,22,67,0.10)] overflow-hidden flex items-center justify-center transition-transform hover:scale-102 ${
        isRoyal
          ? 'border border-[#D4AF37]/80 bg-gradient-to-b from-[#4A0B24] to-[#2B0514]'
          : 'border border-[#D49E32]/70 bg-[#FFFFFF]'
      } ${className}`}
    >
      {/* Inner Decorative Hairline */}
      <div className={`absolute inset-1 border ${shapeClass} pointer-events-none z-10 ${
        isRoyal ? 'border-[#F3D794]/30' : 'border-[#D49E32]/40'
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
            : 'bg-gradient-to-b from-[#FFFFFF] via-[#FFF9F2] to-[#FDF3EA] text-[#8C1643]'
        }`}>
          <span className={`text-4xl sm:text-5xl font-serif font-bold tracking-wider ${
            isRoyal ? 'text-[#F3D794]' : 'text-[#8C1643]'
          }`}>
            {fallbackLetter}
          </span>
          {roleTitle && (
            <span className={`text-[9px] uppercase font-serif tracking-[0.2em] mt-2 line-clamp-1 font-semibold ${
              isRoyal ? 'text-[#D4AF37]' : 'text-[#0E4D45]'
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
          ? 'border border-[#EADBC8] bg-[#FFFFFF] shadow-[0_8px_22px_rgba(140,22,67,0.06)] hover:border-[#B82358]/60'
          : 'border border-[#D4AF37]/50 bg-[#2B0514] shadow-md hover:border-[#D4AF37]'
      }`}
    >
      <div
        className={`aspect-[4/5] w-full overflow-hidden relative flex items-center justify-center ${
          isPalace
            ? 'bg-gradient-to-br from-[#FFFFFF] via-[#FFF9F2] to-[#FDF3EA]'
            : 'bg-gradient-to-br from-[#4A0B24] via-[#5B0E2D] to-[#2B0514]'
        }`}
      >
        {/* If image fails or loading, render refined placeholder card */}
        {hasError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none">
            <div
              className={`w-12 h-12 rounded-full border flex items-center justify-center mb-2 shadow-xs ${
                isPalace
                  ? 'border-[#C8922A]/75 bg-[#FFF9F2] text-[#B82358]'
                  : 'border-[#D4AF37] bg-[#5B0E2D]/60 text-[#D4AF37]'
              }`}
            >
              <Sparkles className={`w-5 h-5 ${isPalace ? 'text-[#B82358]' : 'text-[#F3D794]'}`} />
            </div>
            <span
              className={`text-xs font-serif uppercase tracking-[0.2em] font-semibold ${
                isPalace ? 'text-[#0E4D45]' : 'text-[#D4AF37]'
              }`}
            >
              Moments • {index + 1}
            </span>
            <p
              className={`text-sm font-serif italic mt-1 line-clamp-2 ${
                isPalace ? 'text-[#8C1643]' : 'text-[#FDFBF7]'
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
              ? 'bg-gradient-to-t from-[#8C1643]/85 via-[#B82358]/30 to-transparent'
              : 'bg-gradient-to-t from-[#1A040D]/90 via-[#4A0B24]/40 to-transparent'
          }`}
        >
          <span
            className={`text-xs font-serif uppercase tracking-wider font-semibold ${
              isPalace ? 'text-[#F3D37A]' : 'text-[#F3D794]'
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
