'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import type { PublicVenue } from '@/modules/publishing/domain/public-snapshot.schema';
import { SectionDivider } from '../components/SectionDivider';
import { getHeadingVariants, MOTION_EASINGS } from '@/lib/design-system/motion';

interface PalaceVenueSectionProps {
  venue?: PublicVenue;
  isEnabled?: boolean;
}

export function PalaceVenueSection({ venue, isEnabled = true }: PalaceVenueSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  if (!isEnabled || !venue) return null;

  return (
    <section className="py-16 sm:py-20 px-4 md:px-8 max-w-5xl mx-auto">
      {/* Section Header */}
      <motion.div
        className="text-center mb-12"
        variants={getHeadingVariants(!!shouldReduceMotion)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <span className="text-[#B82358] text-xs font-serif uppercase tracking-[0.3em] font-semibold">
          Location
        </span>
        <h2 className="text-3xl md:text-5xl font-serif text-[#8C1643] font-medium mt-1">
          The Celebration
        </h2>
        <SectionDivider />
        <p className="text-sm md:text-base font-serif italic text-[#4F383F] max-w-md mx-auto">
          We look forward to welcoming you.
        </p>
      </motion.div>

      {/* Venue Card with Embedded Map */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: MOTION_EASINGS.ceremonial }}
        className="rounded-2xl bg-[#FFFFFF] border border-[#EADBC8] shadow-[0_12px_32px_rgba(58,35,41,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-5 relative"
      >
        {/* Venue Information Column */}
        <div className="p-7 sm:p-10 lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-full bg-[#0E4D45] border border-[#C8922A] flex items-center justify-center text-[#FFFFFF] mb-5 shadow-sm">
              <MapPin className="w-5 h-5 text-[#F3D37A]" />
            </div>

            <span className="text-xs uppercase tracking-[0.25em] font-serif font-bold text-[#0E4D45]">
              Venue
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#8C1643] mt-1">
              {venue.name}
            </h3>

            <p className="text-sm sm:text-base font-serif text-[#4F383F] mt-3 leading-relaxed">
              {venue.address}
              {venue.city ? `, ${venue.city}` : ''}
              {venue.state ? `, ${venue.state}` : ''}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            {venue.directionsUrl && (
              <a
                href={venue.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#C92C65] to-[#B82358] text-[#FFFFFF] font-serif text-xs uppercase tracking-widest font-semibold hover:from-[#B82358] hover:to-[#9E1B4F] transition-all shadow-[0_8px_20px_rgba(184,35,88,0.28)]"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3 ml-0.5 opacity-85" />
              </a>
            )}
          </div>
        </div>

        {/* Embedded Map Column */}
        <div className="lg:col-span-3 min-h-[300px] lg:min-h-full bg-[#FFF9F2] relative border-t lg:border-t-0 lg:border-l border-[#EADBC8]">
          <iframe
            title={`Map location for ${venue.name}`}
            src={
              venue.googleMapsEmbedUrl ||
              'https://maps.google.com/maps?q=Bengaluru&t=&z=12&ie=UTF8&iwloc=&output=embed'
            }
            className="absolute inset-0 w-full h-full border-0"
            loading="lazy"
            allowFullScreen
          />
        </div>
      </motion.div>
    </section>
  );
}
