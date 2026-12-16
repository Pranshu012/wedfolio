'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion, type Variants } from 'motion/react';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import type { PublicEventScheduleItem } from '@/modules/publishing/domain/public-snapshot.schema';
import { BurgundyJacquardBackdrop, CornerFloralMotif } from '../components/RoyalArchMotifs';
import { MOTION_EASINGS, MOTION_DURATIONS } from '@/lib/design-system/motion';

interface PalaceItinerarySectionProps {
  schedule: PublicEventScheduleItem[];
}

export function PalaceItinerarySection({ schedule }: PalaceItinerarySectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll-linked progress for drawing down the antique-gold timeline
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 75%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });
  const lineScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  if (!schedule || schedule.length === 0) return null;

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: MOTION_DURATIONS.headingReveal, ease: MOTION_EASINGS.ceremonial },
    },
  };

  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 28,
      scale: shouldReduceMotion ? 1 : 0.985,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: MOTION_DURATIONS.cardReveal,
        ease: MOTION_EASINGS.ceremonial,
        staggerChildren: 0.05,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' as const },
    },
  };

  const markerVariants: Variants = {
    hidden: { scale: shouldReduceMotion ? 1 : 0.55, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: MOTION_DURATIONS.marker, ease: MOTION_EASINGS.spring },
    },
  };

  return (
    <section className="relative py-20 sm:py-28 px-4 md:px-8 bg-gradient-to-b from-[#54172C] via-[#471124] to-[#54172C] border-y border-[#C5A052]/45 overflow-hidden">
      <BurgundyJacquardBackdrop opacity={0.9} />

      {/* Restrained Antique-Gold Top & Bottom Architectural Trim Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-3 inset-x-6 sm:inset-x-12 h-px bg-gradient-to-r from-transparent via-[#C5A052]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 inset-x-6 sm:inset-x-12 h-px bg-gradient-to-r from-transparent via-[#C5A052]/45 to-transparent"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Heading Reveal */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={headerVariants}
          className="text-center mb-14 sm:mb-20"
        >
          <span className="font-cinzel text-[11px] uppercase tracking-[0.32em] text-[#E8D4A4] font-semibold">
            Royal Festivities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-cormorant text-[#FFF6E9] font-semibold mt-1.5">
            Wedding Celebrations
          </h2>

          {/* Antique-Gold & Ivory Ornamental Divider */}
          <div aria-hidden="true" className="flex items-center justify-center gap-3 my-4">
            <span className="w-16 sm:w-24 h-px bg-gradient-to-r from-transparent to-[#C5A052]/80" />
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#E8D4A4]" fill="none">
              <circle cx="12" cy="12" r="4.5" stroke="#C5A052" strokeWidth="1.1" />
              <path d="M12 2 L13.5 7.5 L12 6 L10.5 7.5 Z" fill="#C5A052" />
              <path d="M12 22 L13.5 16.5 L12 18 L10.5 16.5 Z" fill="#C5A052" />
              <path d="M2 12 L7.5 10.5 L6 12 L7.5 13.5 Z" fill="#C5A052" />
              <path d="M22 12 L16.5 10.5 L18 12 L16.5 13.5 Z" fill="#C5A052" />
            </svg>
            <span className="w-16 sm:w-24 h-px bg-gradient-to-l from-transparent to-[#C5A052]/80" />
          </div>

          <p className="text-base sm:text-lg font-cormorant italic text-[#E8D4A4]/90 max-w-md mx-auto">
            Moments to cherish. Traditions to celebrate.
          </p>
        </motion.div>

        {/* Animated Vertical Antique-Gold Timeline */}
        <div
          ref={containerRef}
          className="relative ml-4 md:ml-24 pl-8 sm:pl-10 md:pl-14 space-y-12 sm:space-y-16"
        >
          {/* Subtle Static Guide Line */}
          <div className="absolute left-0 top-4 bottom-6 w-[1.5px] bg-[#C5A052]/25" />

          {/* Progressively Drawn Antique-Gold Timeline */}
          {!shouldReduceMotion && (
            <motion.div
              style={{ scaleY: lineScaleY }}
              className="absolute left-0 top-4 bottom-6 w-[2px] origin-top bg-gradient-to-b from-[#E8D4A4] via-[#C5A052] to-[#E8D4A4] shadow-[0_0_12px_rgba(197,160,82,0.45)]"
            />
          )}

          {schedule.map((event, idx) => (
            <div key={event.id || idx} className="relative">
              {/* Restrained Traditional Floral Timeline Marker */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={markerVariants}
                className="absolute -left-[43px] sm:-left-[51px] md:-left-[67px] top-6 w-6 h-6 rounded-full bg-[#54172C] border border-[#C5A052] flex items-center justify-center shadow-[0_0_14px_rgba(197,160,82,0.45)] z-10"
                aria-hidden="true"
              >
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-[#E8D4A4]" fill="currentColor">
                  <path d="M8 1.5 L9.3 6.2 L14 8 L9.3 9.8 L8 14.5 L6.7 9.8 L2 8 L6.7 6.2 Z" />
                </svg>
              </motion.div>

              {/* Editorial Champagne-Ivory Event Panel (#FFF6E9) */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={cardVariants}
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: -3,
                        transition: { duration: 0.25, ease: 'easeOut' as const },
                      }
                }
                className="relative p-6 sm:p-8 md:p-10 rounded-xl bg-[#FFF6E9] border border-[#C5A052]/70 shadow-[0_20px_48px_rgba(18,3,9,0.42)] transition-transform overflow-hidden"
              >
                {/* Thin Inner Pale-Gold Hairline & Delicate Corner Motifs */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 border border-[#E8D4A4]/85 rounded-lg"
                />
                <CornerFloralMotif className="absolute top-3 right-3 w-7 h-7 opacity-75" flip />

                <div className="relative z-10">
                  {/* Small Uppercase Montserrat Date & Time Labels */}
                  <motion.div
                    variants={itemVariants}
                    className="flex flex-wrap items-center gap-3 mb-3"
                  >
                    <span className="inline-flex items-center gap-1.5 font-montserrat text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-semibold text-[#721F37] bg-[#EDE0CE]/75 border border-[#C5A052]/55 px-3 py-1 rounded-full">
                      <Calendar className="w-3 h-3 text-[#C5A052]" />
                      {event.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-montserrat text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-medium text-[#49352E]">
                      <Clock className="w-3 h-3 text-[#A17C43]" />
                      {event.startTime}
                      {event.endTime ? ` – ${event.endTime}` : ''}
                    </span>
                  </motion.div>

                  {/* Large Elegant Cormorant Garamond Event Title */}
                  <motion.h3
                    variants={itemVariants}
                    className="font-cormorant text-2xl sm:text-3xl md:text-[34px] font-bold text-[#54172C] tracking-tight leading-snug"
                  >
                    {event.name}
                  </motion.h3>

                  {/* Venue Name */}
                  <motion.div
                    variants={itemVariants}
                    className="flex items-center gap-2 font-cinzel text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#721F37] font-semibold mt-2"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#C5A052] flex-shrink-0" />
                    <span>{event.venueName}</span>
                  </motion.div>

                  {/* Subtle Gold Hairline */}
                  <div
                    aria-hidden="true"
                    className="w-12 h-px bg-[#C5A052]/55 my-3.5"
                  />

                  {/* Event Description in Understated Italic Serif */}
                  {event.description && (
                    <motion.p
                      variants={itemVariants}
                      className="text-base sm:text-lg font-cormorant italic text-[#49352E] leading-relaxed"
                    >
                      {event.description}
                    </motion.p>
                  )}

                  {/* Dress Code */}
                  {event.dressCode && (
                    <motion.div
                      variants={itemVariants}
                      className="mt-4 pt-3 border-t border-[#E8D4A4]/90 flex flex-wrap items-center gap-2"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#C5A052] flex-shrink-0" />
                      <span className="font-montserrat text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A17C43]">
                        Attire:
                      </span>
                      <span className="font-cormorant italic text-sm sm:text-base text-[#49352E]">
                        {event.dressCode}
                      </span>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
