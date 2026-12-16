'use client';

import React from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'motion/react';

/**
 * Subtle antique-gold top reading progress hairline that tracks page scroll position
 * smoothly underneath the opening curtain overlay.
 */
export function PalaceScrollProgress() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothProgress }}
      className="pointer-events-none fixed top-0 inset-x-0 h-[2.5px] origin-left z-30 bg-gradient-to-r from-[#C5A052]/80 via-[#E8D4A4] to-[#721F37]"
    />
  );
}
