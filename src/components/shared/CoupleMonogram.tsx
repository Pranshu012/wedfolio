'use client';

import React from 'react';
import { assetUrl, cn } from '@/lib/utils';

export type MonogramTone =
  | 'gold'
  | 'ivory'
  | 'wine'
  | 'burgundy'
  | 'bronze'
  | 'raspberry'
  | 'teal'
  | 'marigold'
  | 'charcoal';

interface CoupleMonogramProps {
  /**
   * Color tone adapted to surface background:
   * - 'gold': Champagne/antique gold for dark burgundy wax seals
   * - 'ivory': Warm ivory (#FFFBF5) for Raspberry/Teal/Dark surfaces
   * - 'wine': Deep wine (#4A0E17)
   * - 'burgundy': Wine burgundy (#721F37) for royal champagne plaques
   * - 'bronze': Warm bronze gold (#8C6A29)
   * - 'raspberry': Vibrant Raspberry (#C83252)
   * - 'teal': Deep Teal (#145E5B)
   * - 'marigold': Marigold (#E8AC36)
   * - 'charcoal': Warm Charcoal (#302A2A)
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
  burgundy: '/brand/ps-monogram-burgundy.png',
  bronze: '/brand/ps-monogram-bronze.png',
  raspberry: '/brand/ps-monogram-raspberry.png',
  teal: '/brand/ps-monogram-teal.png',
  marigold: '/brand/ps-monogram-marigold.png',
  charcoal: '/brand/ps-monogram-charcoal.png',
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
