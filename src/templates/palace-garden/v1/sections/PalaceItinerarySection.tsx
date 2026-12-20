'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion, type Variants } from 'motion/react';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';
import type {
  PublicEventScheduleItem,
  PublicWeddingSnapshot,
} from '@/modules/publishing/domain/public-snapshot.schema';
import { DownloadItineraryButton } from '@/components/interactive/share/DownloadItineraryButton';
import { formatEventDayHeader } from '@/lib/date-utils';
import { BurgundyJacquardBackdrop, CornerFloralMotif } from '../components/RoyalArchMotifs';
import { MOTION_EASINGS, MOTION_DURATIONS } from '@/lib/design-system/motion';

interface PalaceItinerarySectionProps {
  schedule: PublicEventScheduleItem[];
  content?: PublicWeddingSnapshot;
}

type EventKind = 'haldi' | 'mehndi' | 'mayra' | 'vivah' | 'reception';

function resolveEventKind(event: PublicEventScheduleItem): EventKind {
  const key = `${event.id} ${event.name}`.toLowerCase();
  if (key.includes('haldi')) return 'haldi';
  if (key.includes('mehndi') || key.includes('mehendi') || key.includes('sangeet') || key.includes('music')) return 'mehndi';
  if (key.includes('mayra') || key.includes('binola') || key.includes('mamera') || key.includes('posara')) return 'mayra';
  if (key.includes('vivah') || key.includes('lagan') || key.includes('lagna') || key.includes('shadi') || key.includes('wedding') || key.includes('phera')) return 'vivah';
  return 'reception';
}

/**
 * Compact horizontal antique-gold & deep-burgundy decorative illustration strip tailored to each wedding function.
 */
function EventFunctionIllustration({ event }: { event: PublicEventScheduleItem }) {
  const kind = resolveEventKind(event);

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-11 sm:h-12 mb-4 rounded-lg bg-gradient-to-r from-[#EDE0CE]/35 via-[#FFF2DC]/75 to-[#EDE0CE]/35 border border-[#C5A052]/35 flex items-center justify-center overflow-hidden px-4"
    >
      {/* Subtle Horizontal Indian Jaali Side Lattice Dots */}
      <svg
        viewBox="0 0 360 44"
        className="w-full max-w-[320px] h-9 text-[#B58A3B]"
        fill="none"
      >
        {/* Left & Right Ornamental Floral Vine Arms */}
        <path
          d="M10 22 H92 C104 22 112 16 122 16"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M350 22 H268 C256 22 248 16 238 16"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="48" cy="22" r="2" fill="currentColor" fillOpacity="0.45" />
        <circle cx="72" cy="22" r="1.4" fill="#721F37" fillOpacity="0.45" />
        <circle cx="312" cy="22" r="2" fill="currentColor" fillOpacity="0.45" />
        <circle cx="288" cy="22" r="1.4" fill="#721F37" fillOpacity="0.45" />

        {kind === 'haldi' && (
          <g transform="translate(180 22)">
            {/* Brass Haldi Urli Bowl & Blooming Marigold Garland */}
            <path d="M-24 4 Q-22 14 0 14 Q22 14 24 4 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.2" />
            <ellipse cx="0" cy="4" rx="24" ry="4" fill="#FFF9F2" stroke="currentColor" strokeWidth="1.15" />
            {/* Marigold Petals & Turmeric Mound */}
            <circle cx="-11" cy="2" r="4.2" fill="#D4AF37" fillOpacity="0.45" stroke="currentColor" strokeWidth="0.95" />
            <circle cx="0" cy="0" r="5" fill="#C5A052" fillOpacity="0.5" stroke="#721F37" strokeOpacity="0.6" strokeWidth="0.95" />
            <circle cx="11" cy="2" r="4.2" fill="#D4AF37" fillOpacity="0.45" stroke="currentColor" strokeWidth="0.95" />
            <path d="M-40 -6 Q-28 4 -18 -2 M40 -6 Q28 4 18 -2" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1" strokeLinecap="round" />
          </g>
        )}

        {kind === 'mehndi' && (
          <g transform="translate(180 22)">
            {/* Ornate Paisley Henna Motif Flanked by Traditional Musical Curves */}
            <path
              d="M0 -14 C10 -10 14 0 8 9 C4 14 -5 14 -9 8 C-13 2 -9 -7 -1 -9 C3 -10 5 -6 2 -3"
              fill="currentColor"
              fillOpacity="0.16"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <circle cx="-1" cy="3" r="2.2" fill="#721F37" fillOpacity="0.7" />
            {/* Symmetrical Ghungroo & Swirl Accents */}
            <path d="M-28 6 C-22 -6 -16 -6 -14 2 M28 6 C22 -6 16 -6 14 2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            <circle cx="-28" cy="8" r="2.2" fill="currentColor" fillOpacity="0.65" />
            <circle cx="28" cy="8" r="2.2" fill="currentColor" fillOpacity="0.65" />
          </g>
        )}

        {kind === 'mayra' && (
          <g transform="translate(180 22)">
            {/* Twin Sacred Kalash & Ceremonial Gift Thali */}
            <path d="M-22 10 H22" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="-11" cy="3" r="6" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.15" />
            <path d="M-15 -3 Q-11 -9 -7 -3" stroke="#721F37" strokeOpacity="0.7" strokeWidth="1.1" fill="none" />
            <circle cx="11" cy="3" r="6" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.15" />
            <path d="M7 -3 Q11 -9 15 -3" stroke="#721F37" strokeOpacity="0.7" strokeWidth="1.1" fill="none" />
            <path d="M0 -13 L2.5 -7 L0 -4 L-2.5 -7 Z" fill="#721F37" fillOpacity="0.75" />
          </g>
        )}

        {kind === 'vivah' && (
          <g transform="translate(180 22)">
            {/* Royal Cusped Mandapam Arch & Intertwined Varmala Garlands */}
            <path
              d="M-34 13 V-4 C-22 -6 -12 -10 0 -15 C12 -10 22 -6 34 -4 V13"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="currentColor"
              fillOpacity="0.08"
            />
            <circle cx="-7" cy="2" r="7.5" stroke="#721F37" strokeOpacity="0.72" strokeWidth="1.15" />
            <circle cx="7" cy="2" r="7.5" stroke="currentColor" strokeWidth="1.15" />
            <circle cx="0" cy="-15" r="2" fill="#721F37" fillOpacity="0.8" />
          </g>
        )}

        {kind === 'reception' && (
          <g transform="translate(180 22)">
            {/* Hanging Palace Lanterns & Celebration Lotus */}
            <line x1="-22" y1="-15" x2="-22" y2="-5" stroke="currentColor" strokeWidth="1" />
            <path d="M-27 -5 H-17 L-15 5 L-22 11 L-29 5 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.1" />
            <line x1="22" y1="-15" x2="22" y2="-5" stroke="currentColor" strokeWidth="1" />
            <path d="M17 -5 H27 L29 5 L22 11 L15 5 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.1" />
            {/* Center Celebration Lotus */}
            <path d="M0 -11 C4 -4 4 4 0 9 C-4 4 -4 -4 0 -11 Z" fill="#721F37" fillOpacity="0.22" stroke="#721F37" strokeOpacity="0.7" strokeWidth="1" />
            <path d="M0 9 C-7 7 -10 2 -8 -4 C-4 -1 -2 4 0 9 Z M0 9 C7 7 10 2 8 -4 C4 -1 2 4 0 9 Z" stroke="currentColor" strokeWidth="1" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function PalaceItinerarySection({ schedule, content }: PalaceItinerarySectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Smooth scroll-linked progress for drawing down the antique-gold timeline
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
      y: shouldReduceMotion ? 0 : 24,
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
    <section className="relative py-20 sm:py-24 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-[#54172C] via-[#471124] to-[#54172C] border-y border-[#C5A052]/45 overflow-hidden">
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

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Heading Reveal */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={headerVariants}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="font-montserrat text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#E8D4A4] font-semibold">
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

          <p className="text-base sm:text-lg font-lora italic text-[#E8D4A4]/90 max-w-md mx-auto">
            Moments to cherish. Traditions to celebrate.
          </p>
        </motion.div>

        {/* Connected Vertical Antique-Gold Timeline Across All Five Days */}
        <div
          ref={containerRef}
          className="relative ml-3 sm:ml-6 md:ml-16 pl-7 sm:pl-10 md:pl-12"
        >
          {/* Subtle Static Guide Line */}
          <div className="absolute left-0 top-6 bottom-6 w-[1.5px] bg-[#C5A052]/25" />

          {/* Progressively Drawn Antique-Gold Timeline */}
          {!shouldReduceMotion && (
            <motion.div
              style={{ scaleY: lineScaleY }}
              className="absolute left-0 top-6 bottom-6 w-[2px] origin-top bg-gradient-to-b from-[#E8D4A4] via-[#C5A052] to-[#E8D4A4] shadow-[0_0_12px_rgba(197,160,82,0.45)]"
            />
          )}

          {schedule.map((event, idx) => {
            const formattedDayDate = formatEventDayHeader(event.date);
            const activities =
              event.activities && event.activities.length > 0
                ? event.activities
                : [event.endTime ? `${event.startTime} – ${event.endTime}` : event.startTime];

            return (
              <React.Fragment key={event.id || idx}>
                <div className="relative">
                  {/* Floral Antique-Gold Timeline Marker */}
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                    variants={markerVariants}
                    className="absolute -left-[39px] sm:-left-[51px] md:-left-[59px] top-6 w-6 h-6 rounded-full bg-[#54172C] border border-[#C5A052] flex items-center justify-center shadow-[0_0_14px_rgba(197,160,82,0.45)] z-10"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-[#E8D4A4]" fill="currentColor">
                      <path d="M8 1.5 L9.3 6.2 L14 8 L9.3 9.8 L8 14.5 L6.7 9.8 L2 8 L6.7 6.2 Z" />
                    </svg>
                  </motion.div>

                  {/* Warm Ivory Event Card (#FFF6E9) */}
                  <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.18 }}
                    variants={cardVariants}
                    className="relative p-5 sm:p-7 rounded-xl bg-[#FFF6E9] border border-[#C5A052]/70 shadow-[0_14px_34px_rgba(18,3,9,0.28)] hover:border-[#C5A052] hover:shadow-[0_18px_40px_rgba(18,3,9,0.34)] transition-[border-color,box-shadow] duration-200 overflow-hidden"
                  >
                    {/* Thin Inner Pale-Gold Hairline & Traditional Corner Motifs */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2 border border-[#E8D4A4]/85 rounded-lg"
                    />
                    <CornerFloralMotif className="absolute top-2.5 right-2.5 w-6 h-6 opacity-70" flip />
                    <CornerFloralMotif className="absolute bottom-2.5 right-2.5 w-6 h-6 opacity-55 -scale-y-100" flip />

                    <div className="relative z-10">
                      {/* Compact Horizontal Function Illustration */}
                      <motion.div variants={itemVariants}>
                        <EventFunctionIllustration event={event} />
                      </motion.div>

                      {/* Date Badge in Montserrat */}
                      <motion.div variants={itemVariants} className="mb-2.5">
                        <span className="inline-flex items-center gap-1.5 font-montserrat text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-semibold text-[#721F37] bg-[#EDE0CE]/75 border border-[#C5A052]/55 px-3 py-1 rounded-full">
                          <Calendar className="w-3 h-3 text-[#B58A3B] flex-shrink-0" />
                          <span>{formattedDayDate}</span>
                        </span>
                      </motion.div>

                      {/* Main Event Title in Cormorant Garamond */}
                      <motion.h3
                        variants={itemVariants}
                        className="font-cormorant text-[26px] sm:text-[32px] font-bold text-[#54172C] tracking-wide leading-snug"
                      >
                        {event.name}
                      </motion.h3>

                      {/* Event Description in Lora */}
                      {event.description && (
                        <motion.p
                          variants={itemVariants}
                          className="font-lora text-sm sm:text-[15.5px] text-[#49352E] leading-relaxed mt-2"
                        >
                          {event.description}
                        </motion.p>
                      )}

                      {/* Subtle Gold Divider */}
                      <div
                        aria-hidden="true"
                        className="w-14 h-px bg-[#C5A052]/55 my-3.5"
                      />

                      {/* Function Timings / Activities & Venue in Montserrat */}
                      <motion.div
                        variants={itemVariants}
                        className="flex flex-col gap-2"
                      >
                        <div className="flex flex-col gap-1.5">
                          {activities.map((activity, actIdx) => (
                            <div
                              key={actIdx}
                              className="flex items-start gap-2 font-montserrat text-[11px] sm:text-xs font-semibold tracking-[0.06em] text-[#721F37]"
                            >
                              <Clock className="w-3.5 h-3.5 text-[#B58A3B] mt-0.5 flex-shrink-0" />
                              <span>{activity}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-start gap-2 font-montserrat text-[11px] sm:text-xs font-medium tracking-[0.12em] uppercase text-[#543B30] pt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-[#B58A3B] mt-0.5 flex-shrink-0" />
                          <span>{event.venueName}</span>
                        </div>

                        {event.directionsUrl && (
                          <div className="pt-1.5">
                            <a
                              href={event.directionsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Get directions to ${event.venueName} for ${event.name}`}
                              className="group/dir inline-flex items-center gap-2 px-3.5 py-2 min-h-[36px] rounded-full bg-[#64152F] text-[#FFF6E9] border border-[#C5A052]/65 hover:border-[#E8D4A4] hover:bg-[#721F37] hover:shadow-[0_4px_14px_rgba(197,160,82,0.28)] active:scale-[0.98] font-montserrat text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-semibold transition-all duration-200"
                            >
                              <Navigation className="w-3 h-3 text-[#C5A052] group-hover/dir:text-[#E8D4A4] transition-colors duration-200 flex-shrink-0" />
                              <span>Get Directions</span>
                            </a>
                          </div>
                        )}
                      </motion.div>
                    </div>
                  </motion.div>
                </div>

                {/* Elegant Gold Ornamental Marker Between Event Cards */}
                {idx < schedule.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center gap-3 py-4 sm:py-5"
                  >
                    <span className="w-12 sm:w-16 h-px bg-gradient-to-r from-transparent to-[#C5A052]/65" />
                    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#E8D4A4]" fill="none">
                      <path
                        d="M12 3 L14.5 9.5 L21 12 L14.5 14.5 L12 21 L9.5 14.5 L3 12 L9.5 9.5 Z"
                        fill="#C5A052"
                        fillOpacity="0.85"
                      />
                    </svg>
                    <span className="w-12 sm:w-16 h-px bg-gradient-to-l from-transparent to-[#C5A052]/65" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Groom-Side Ceremonial Note (e.g., Baraat Departure) */}
        {content?.ceremonialNote && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: MOTION_EASINGS.ceremonial }}
            className="mt-10 sm:mt-12 max-w-2xl mx-auto"
          >
            <div className="relative rounded-xl bg-[#FFF6E9] border border-[#C5A052]/80 shadow-[0_14px_34px_rgba(18,3,9,0.28)] px-6 py-6 sm:px-9 sm:py-7 text-center overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 border border-[#E8D4A4]/90 rounded-lg"
              />
              <CornerFloralMotif className="hidden sm:block absolute top-2.5 left-2.5 w-6 h-6 opacity-70" />
              <CornerFloralMotif className="hidden sm:block absolute top-2.5 right-2.5 w-6 h-6 opacity-70" flip />

              <div className="relative z-10 flex flex-col items-center">
                <span className="font-cinzel text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-semibold text-[#A17C43]">
                  {content.ceremonialNote.label}
                  {content.ceremonialNote.title ? ` • ${content.ceremonialNote.title}` : ''}
                </span>

                <div
                  aria-hidden="true"
                  className="flex items-center justify-center gap-2.5 my-2.5 w-32"
                >
                  <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#C5A052]/70" />
                  <span className="text-[9px] text-[#C5A052]">✦</span>
                  <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#C5A052]/70" />
                </div>

                <p className="font-lora text-sm sm:text-[15.5px] text-[#54172C] leading-relaxed max-w-xl">
                  {content.ceremonialNote.message}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Royal Event Itinerary PDF Download Call-to-Action */}
        {content && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: MOTION_EASINGS.ceremonial }}
            className="mt-10 sm:mt-12 flex flex-col items-center text-center"
          >
            <DownloadItineraryButton content={content} variant="gold-on-burgundy" />
            <p className="font-lora italic text-xs sm:text-sm text-[#E8D4A4]/85 mt-3">
              Save our bespoke royal wedding booklet with timings &amp; venue directions.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
