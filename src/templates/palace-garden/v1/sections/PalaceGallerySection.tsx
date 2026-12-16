'use client';

import React from 'react';
import { PalacePhotoDeck } from '../components/PalacePhotoDeck';
import type { PublicGalleryItem } from '@/modules/publishing/domain/public-snapshot.schema';

interface PalaceGallerySectionProps {
  items: PublicGalleryItem[];
}

export function PalaceGallerySection({ items }: PalaceGallerySectionProps) {
  return (
    <PalacePhotoDeck
      items={items}
      title="Captured Moments"
      subtitle="Swipe right through our cherished memories."
    />
  );
}
