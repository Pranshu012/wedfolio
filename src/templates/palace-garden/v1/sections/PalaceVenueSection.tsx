'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import type { PublicVenue } from '@/modules/publishing/domain/public-snapshot.schema';
import { SectionDivider } from '../components/SectionDivider';
import {
  CornerFloralMotif,
  PalaceEntranceBackdrop,
  RoyalPaperTexture,
} from '../components/RoyalArchMotifs';
import { getHeadingVariants, MOTION_EASINGS } from '@/lib/design-system/motion';

interface PalaceVenueSectionProps {
  venue?: PublicVenue;
  isEnabled?: boolean;
}

export function PalaceVenueSection({ venue, isEnabled = true }: PalaceVenueSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const backdropParallaxY = useTransform(scrollYProgress, [0, 1], [28, -14]);

  if (!isEnabled || !venue) return null;

  const formattedAddress =
    venue.city && venue.address.toLowerCase().includes(venue.city.toLowerCase())
      ? venue.address
      : `${venue.address}${venue.city ? `, ${venue.city}` : ''}${venue.state ? `, ${venue.state}` : ''}`;

  const resolvedEmbedUrl =
    venue.googleMapsEmbedUrl ||
    (venue.coordinates
      ? `https://www.google.com/maps?q=${venue.coordinates.lat},${venue.coordinates.lng}&z=16&hl=en&output=embed`
      : `https://www.google.com/maps?q=${encodeURIComponent(`${venue.name}, ${formattedAddress}`)}&z=16&hl=en&output=embed`);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-24 px-4 md:px-8 bg-[#EDE0CE] border-t border-[#C5A052]/35 overflow-hidden"
    >
      <RoyalPaperTexture opacity={0.14} />
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: backdropParallaxY }}
        className="pointer-events-none absolute inset-0"
      >
        <PalaceEntranceBackdrop />
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          variants={getHeadingVariants(!!shouldReduceMotion)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="font-cinzel text-[11px] uppercase tracking-[0.3em] text-[#A17C43] font-semibold">
            Location
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-cormorant text-[#54172C] font-semibold mt-1.5">
            The Celebration
          </h2>
          <SectionDivider />
          <p className="text-base sm:text-lg font-cormorant italic text-[#49352E] max-w-md mx-auto">
            We look forward to welcoming you.
          </p>
        </motion.div>

        {/* Centered Elegant Champagne-Ivory Venue Panel */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: MOTION_EASINGS.ceremonial }}
          className="relative max-w-3xl mx-auto rounded-xl bg-[#FFF6E9] border border-[#C5A052]/70 shadow-[0_18px_44px_rgba(73,53,46,0.12)] p-6 sm:p-10 text-center overflow-hidden"
        >
          {/* Thin Pale-Gold Inner Border & Corner Motifs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 border border-[#E8D4A4]/85 rounded-lg"
          />
          <CornerFloralMotif className="absolute top-3 left-3 w-8 h-8 opacity-75" />
          <CornerFloralMotif className="absolute top-3 right-3 w-8 h-8 opacity-75" flip />

          <div className="relative z-10 flex flex-col items-center">
            <div className="w-11 h-11 rounded-full bg-[#54172C] border border-[#C5A052] flex items-center justify-center mb-4 shadow-sm">
              <MapPin className="w-5 h-5 text-[#E8D4A4]" />
            </div>

            <span className="font-cinzel text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-semibold text-[#A17C43]">
              Venue
            </span>

            <h3 className="font-cormorant text-2xl sm:text-4xl font-bold text-[#721F37] mt-1.5 tracking-tight">
              {venue.name}
            </h3>

            <p className="font-montserrat text-xs sm:text-sm text-[#49352E] mt-2.5 leading-relaxed max-w-md">
              {formattedAddress}
            </p>

            {/* Antique-Gold Decorative Divider */}
            <div aria-hidden="true" className="flex items-center justify-center gap-3 my-6 w-full max-w-xs">
              <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#C5A052]/70" />
              <span className="text-[10px] text-[#C5A052]">✦</span>
              <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#C5A052]/70" />
            </div>

            {/* Compact Framed Google Maps Panel (Does Not Dominate Section) */}
            <div className="w-full max-w-xl h-[230px] sm:h-[260px] rounded-lg overflow-hidden border border-[#C5A052]/55 bg-[#EDE0CE]/50 shadow-inner relative">
              <iframe
                title={`Map location for ${venue.name}`}
                src={resolvedEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            {/* Burgundy Google Maps Navigation Button with Antique-Gold Icon */}
            {venue.directionsUrl && (
              <a
                href={venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-b from-[#721F37] to-[#54172C] hover:brightness-110 active:scale-[0.98] text-[#FFF6E9] border border-[#C5A052]/75 font-montserrat text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-semibold transition-all shadow-[0_8px_22px_rgba(84,23,44,0.28)]"
              >
                <Navigation className="w-3.5 h-3.5 text-[#C5A052]" />
                <span>GET DIRECTIONS</span>
                <ExternalLink className="w-3 h-3 text-[#E8D4A4] ml-0.5" />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
