'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { assetUrl } from '@/lib/utils';
import { MOTION_EASINGS } from '@/lib/design-system/motion';

interface SectionDividerProps {
  className?: string;
  animated?: boolean;
}

export function SectionDivider({ className = '', animated = true }: SectionDividerProps) {
  const shouldReduceMotion = useReducedMotion();

  if (!animated) {
    return (
      <div className={`flex items-center justify-center my-4 ${className}`} aria-hidden="true">
        <img
          src={assetUrl('/themes/palace-garden/section-divider.svg')}
          alt=""
          className="w-48 sm:w-64 h-auto opacity-80"
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0.85, scaleX: 1 } : { opacity: 0, scaleX: 0.78 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, ease: MOTION_EASINGS.ceremonial }}
      className={`flex items-center justify-center my-4 ${className}`}
      aria-hidden="true"
    >
      <img
        src={assetUrl('/themes/palace-garden/section-divider.svg')}
        alt=""
        className="w-48 sm:w-64 h-auto opacity-80"
      />
    </motion.div>
  );
}
