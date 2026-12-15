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
      className={`relative min-h-screen bg-[#FFF9F2] text-[#3A2329] ${className}`}
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 0%, rgba(255, 253, 249, 0.8) 0%, transparent 70%),
          radial-gradient(circle at 50% 100%, rgba(234, 219, 200, 0.25) 0%, transparent 60%),
          url('${assetUrl('/themes/palace-garden/vintage-parchment-texture.jpg')}')
        `,
        backgroundRepeat: 'repeat',
        backgroundSize: 'auto, auto, 800px 800px',
        ...style,
      }}
    >
      {/* Subtle Sunlit Ivory Edge Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-20"
        style={{
          boxShadow: 'inset 0 0 120px 30px rgba(200, 146, 42, 0.12)',
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
