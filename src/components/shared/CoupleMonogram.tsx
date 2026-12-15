'use client';

import React from 'react';
import { assetUrl, cn } from '@/lib/utils';

export type MonogramTone = 'gold' | 'ivory' | 'wine' | 'bronze';

interface CoupleMonogramProps {
  /**
   * Color tone adapted to surface background:
   * - 'gold': Champagne/antique gold for dark burgundy wax seals & royal sections
   * - 'ivory': Warm ivory for dark backgrounds
   * - 'wine': Deep wine (#4A0E17) for light warm parchment backgrounds
   * - 'bronze': Subtle antique gold/bronze (#8C6A29) for subtle parchment crests
   */
  tone?: MonogramTone;
  alt?: string;
  className?: string;
  decorative?: boolean;
}

const TONE_ASSET_MAP: Record<MonogramTone, string> = {
  gold: '/brand/ps-monogram-gold.png',
  ivory: '/brand/ps-monogram-ivory.png',
  wine: '/brand/ps-monogram-wine.png',
  bronze: '/brand/ps-monogram-bronze.png',
};

export function CoupleMonogram({
  tone = 'gold',
  alt = 'Shreya & Pranshu Monogram',
  className,
  decorative = false,
}: CoupleMonogramProps) {
  return (
    <img
      src={assetUrl(TONE_ASSET_MAP[tone])}
      alt={decorative ? '' : alt}
      aria-hidden={decorative ? 'true' : undefined}
      draggable={false}
      className={cn('object-contain select-none pointer-events-none', className)}
    />
  );
}
