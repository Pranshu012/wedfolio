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
      className={`relative min-h-screen bg-[#FFF4E8] text-[#302A2A] ${className}`}
      style={{
        backgroundImage: `
          radial-gradient(circle at 50% 0%, rgba(255, 251, 245, 0.72) 0%, transparent 70%),
          radial-gradient(circle at 50% 100%, rgba(232, 216, 200, 0.35) 0%, transparent 60%),
          url('${assetUrl('/themes/palace-garden/vintage-parchment-texture.jpg')}')
        `,
        backgroundRepeat: 'repeat',
        backgroundSize: 'auto, auto, 800px 800px',
        ...style,
      }}
    >
      {/* Subtle Warm Ivory Vignette around Viewport Edges */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-25"
        style={{
          boxShadow: 'inset 0 0 120px 30px rgba(232, 172, 54, 0.12)',
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
