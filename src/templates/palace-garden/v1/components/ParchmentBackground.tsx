'use client';

import React from 'react';
import { assetUrl } from '@/lib/utils';

interface ParchmentBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function ParchmentBackground({ children, className = '', style }: ParchmentBackgroundProps) {
  return (
    <div
      className={`relative min-h-screen bg-[#FFF6E9] text-[#49352E] ${className}`}
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 0%, rgba(255, 249, 239, 0.8) 0%, transparent 70%),
          radial-gradient(circle at 50% 100%, rgba(237, 224, 206, 0.3) 0%, transparent 60%),
          url('${assetUrl('/themes/palace-garden/vintage-parchment-texture.webp')}')
        `,
        backgroundRepeat: 'repeat',
        backgroundSize: 'auto, auto, 800px 800px',
        ...style,
      }}
    >
      {/* Subtle Champagne & Gold Edge Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-20"
        style={{
          boxShadow: 'inset 0 0 120px 30px rgba(197, 160, 82, 0.14)',
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
