'use client';

import React from 'react';
import { PalacePhotoDeck } from '../components/PalacePhotoDeck';
import type { PublicGalleryItem } from '@/modules/publishing/domain/public-snapshot.schema';

interface PalaceGallerySectionProps {
  items: PublicGalleryItem[];
  coupleNames?: string;
}

export function PalaceGallerySection({ items, coupleNames }: PalaceGallerySectionProps) {
  return (
    <PalacePhotoDeck
      items={items}
      title="Captured Moments"
      subtitle="Swipe left through our cherished memories."
      coupleNames={coupleNames}
    />
  );
}
