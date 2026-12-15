'use client';

import React, { useId } from 'react';
import { assetUrl } from '@/lib/utils';

/**
 * Subtle handmade-paper texture layer used across Champagne Ivory and Warm Sandstone sections
 * so no surface looks flat or sterile.
 */
export function RoyalPaperTexture({ opacity = 0.14 }: { opacity?: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 mix-blend-multiply select-none"
      style={{
        opacity,
        backgroundImage: `url('${assetUrl('/themes/palace-garden/vintage-parchment-texture.jpg')}')`,
        backgroundRepeat: 'repeat',
        backgroundSize: '760px 760px',
      }}
    />
  );
}

/**
 * Faint Rajasthani palace cusped arches placed cleanly along the outer left & right edges
 * of editorial sections without crowding central text.
 */
export function PalaceEdgeArches({
  strokeColor = '#C5A052',
  opacity = 0.2,
}: {
  strokeColor?: string;
  opacity?: number;
}) {
  const uid = useId().replace(/:/g, '');

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {(['left', 'right'] as const).map((side) => (
        <svg
          key={side}
          viewBox="0 0 220 420"
          className={`hidden md:block absolute top-0 ${
            side === 'left' ? 'left-0' : 'right-0 -scale-x-100'
          } w-44 lg:w-56 h-full`}
          preserveAspectRatio="none"
          style={{ opacity }}
        >
          <defs>
            <linearGradient id={`edge-arch-${side}-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.85" />
              <stop offset="70%" stopColor={strokeColor} stopOpacity="0.35" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Cusped arch outline */}
          <path
            d="M 190 0 C 168 18, 152 38, 146 62 C 122 68, 108 86, 104 110 C 80 118, 66 138, 64 166 L 64 420"
            fill="none"
            stroke={`url(#edge-arch-${side}-${uid})`}
            strokeWidth="1.35"
          />
          {/* Inner pillar flute hairline */}
          <path
            d="M 48 156 L 48 420 M 32 146 L 32 420"
            fill="none"
            stroke={strokeColor}
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />
          {/* Small jharokha spandrel floral rosette */}
          <circle cx="96" cy="52" r="14" fill="none" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1" />
          <circle cx="96" cy="52" r="3.5" fill={strokeColor} fillOpacity="0.4" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Faint Rajasthani Palace Entrance Arch & Chhatri Silhouette for the Venue section background.
 */
export function PalaceEntranceBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 520"
      className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-full object-cover opacity-[0.17] select-none"
      preserveAspectRatio="xMidYMax slice"
    >
      <g fill="none" stroke="#8C6A32" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        {/* Left Chhatri Dome & Arches */}
        <path d="M 140 520 L 140 245 M 230 520 L 230 245 M 95 245 L 275 245" />
        <path d="M 140 245 C 140 190, 185 170, 185 152 C 185 170, 230 190, 230 245" />
        <line x1="185" y1="134" x2="185" y2="152" />
        <path d="M 140 315 C 155 295, 170 285, 185 275 C 200 285, 215 295, 230 315" />

        {/* Right Mirrored Chhatri Dome & Arches */}
        <path d="M 970 520 L 970 245 M 1060 520 L 1060 245 M 925 245 L 1105 245" />
        <path d="M 970 245 C 970 190, 1015 170, 1015 152 C 1015 170, 1060 190, 1060 245" />
        <line x1="1015" y1="134" x2="1015" y2="152" />
        <path d="M 970 315 C 985 295, 1000 285, 1015 275 C 1030 285, 1045 295, 1060 315" />

        {/* Sweeping Central Cusped Palace Entrance Arch */}
        <path d="M 300 520 L 300 185 C 335 160, 365 140, 395 110 C 445 96, 488 76, 520 48 C 565 36, 600 18, 600 18 C 600 18, 635 36, 680 48 C 712 76, 755 96, 805 110 C 835 140, 865 160, 900 185 L 900 520" />
        <path d="M 330 520 L 330 205 C 362 182, 390 162, 418 134 C 464 120, 502 102, 532 76 C 570 65, 600 48, 600 48 C 600 48, 630 65, 668 76 C 698 102, 736 120, 782 134 C 810 162, 838 182, 870 205 L 870 520" strokeOpacity="0.65" strokeWidth="1" />

        {/* Balustrade Fretwork on Lower Wings */}
        <line x1="40" y1="450" x2="300" y2="450" />
        <line x1="900" y1="450" x2="1160" y2="450" />
      </g>
    </svg>
  );
}

/**
 * Subtle dark burgundy woven damask jacquard background shared by rich #54172C sections
 * (Wedding Celebrations & Footer).
 */
export function BurgundyJacquardBackdrop({ opacity = 1 }: { opacity?: number }) {
  const uid = useId().replace(/:/g, '');

  return (
    <svg
      aria-hidden="true"
      width="100%"
      height="100%"
      className="pointer-events-none absolute inset-0 w-full h-full select-none"
      style={{ opacity }}
    >
      <defs>
        <pattern id={`burgundy-damask-${uid}`} width="180" height="210" patternUnits="userSpaceOnUse">
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M 90 0 C 130 34, 168 65, 180 105 C 168 145, 130 176, 90 210 C 50 176, 12 145, 0 105 C 12 65, 50 34, 90 0 Z"
              stroke="#320917"
              strokeOpacity="0.38"
              strokeWidth="1.1"
            />
            <path
              d="M 90 70 C 101 86, 103 102, 90 118 C 77 102, 79 86, 90 70 Z"
              fill="#350A19"
              fillOpacity="0.38"
              stroke="#721F37"
              strokeOpacity="0.22"
              strokeWidth="0.85"
            />
            <path
              d="M 90 118 C 70 110, 58 96, 60 80 C 74 84, 84 98, 90 118 Z"
              fill="#350A19"
              fillOpacity="0.32"
            />
            <path
              d="M 90 118 C 110 110, 122 96, 120 80 C 106 84, 96 98, 90 118 Z"
              fill="#350A19"
              fillOpacity="0.32"
            />
            <circle cx="90" cy="60" r="1.2" fill="#C5A052" fillOpacity="0.16" />
            <circle cx="90" cy="148" r="1.2" fill="#C5A052" fillOpacity="0.14" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#burgundy-damask-${uid})`} />
    </svg>
  );
}

/**
 * Tiny restrained antique-gold and wine-burgundy floral corner motif.
 */
export function CornerFloralMotif({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
      fill="none"
    >
      <path d="M44 4 L12 4 C8 4, 4 8, 4 12 L4 44" stroke="#C5A052" strokeOpacity="0.6" strokeWidth="1" />
      <path d="M36 9 C26 9, 18 14, 15 22 C14 26, 9 32, 9 38" stroke="#C5A052" strokeOpacity="0.45" strokeWidth="0.85" />
      <circle cx="15" cy="15" r="3" fill="#C5A052" fillOpacity="0.28" stroke="#C5A052" strokeWidth="0.9" />
      <circle cx="15" cy="15" r="1.1" fill="#721F37" fillOpacity="0.8" />
    </svg>
  );
}
