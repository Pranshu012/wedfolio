'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { User, Phone } from 'lucide-react';
import type { PublicContactPerson } from '@/modules/publishing/domain/public-snapshot.schema';
import { SectionDivider } from '../components/SectionDivider';
import { CornerFloralMotif, RoyalPaperTexture } from '../components/RoyalArchMotifs';
import { getHeadingVariants, MOTION_EASINGS } from '@/lib/design-system/motion';

interface PalaceContactSectionProps {
  contacts?: PublicContactPerson[];
}

/**
 * Normalizes a phone string into E.164 `tel:` href (`+91...`) and numeric `wa.me/` digits (`91...`).
 */
export function formatContactHref(phone: string): { telHref: string; whatsappHref: string } {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, '');
  const telHref = trimmed.startsWith('+') ? `tel:+${digits}` : `tel:${digits}`;
  const whatsappHref = `https://wa.me/${digits}`;
  return { telHref, whatsappHref };
}

function WhatsAppIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function PalaceContactSection({ contacts }: PalaceContactSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  if (!contacts || contacts.length === 0) return null;

  return (
    <section
      id="contact"
      aria-label="Get in Touch"
      className="relative py-16 sm:py-20 px-4 md:px-8 bg-[#FFF6E9] border-t border-[#C5A052]/35 overflow-hidden"
    >
      <RoyalPaperTexture opacity={0.14} />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-8 sm:mb-10"
          variants={getHeadingVariants(!!shouldReduceMotion)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="font-cinzel text-[11px] uppercase tracking-[0.3em] text-[#A17C43] font-semibold">
            Family Assistance
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-cormorant text-[#54172C] font-semibold mt-1.5">
            Get in Touch
          </h2>
          <SectionDivider />
          <p className="text-base sm:text-lg font-cormorant italic text-[#49352E] max-w-md mx-auto">
            Our family is just a call away.
          </p>
        </motion.div>

        {/* Three Balanced Contact Cards in One Horizontal Row on Tablet/Desktop, Compact Stack on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5 items-stretch">
          {contacts.map((person, index) => {
            const { telHref, whatsappHref } = formatContactHref(person.phone);
            const shownPhone = person.displayPhone || person.phone;

            return (
              <motion.article
                key={person.id || index}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: MOTION_EASINGS.ceremonial,
                }}
                className="relative h-full rounded-xl bg-[#FFFDF8] border border-[#C5A052]/65 shadow-[0_10px_26px_rgba(73,53,46,0.08)] hover:border-[#C5A052] hover:shadow-[0_14px_32px_rgba(84,23,44,0.12)] transition-all duration-200 px-4 py-4 sm:p-6 flex flex-col items-center justify-between text-center overflow-hidden"
              >
                {/* Thin Inner Antique-Gold Hairline & Corner Motifs */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 border border-[#E8D4A4]/80 rounded-lg"
                />
                <CornerFloralMotif className="hidden sm:block absolute top-2.5 left-2.5 w-6 h-6 opacity-65" />
                <CornerFloralMotif className="hidden sm:block absolute top-2.5 right-2.5 w-6 h-6 opacity-65" flip />

                <div className="relative z-10 w-full flex flex-col items-center">
                  {/* Compact User Icon Crest + Identity */}
                  <div className="flex sm:flex-col items-center gap-3 sm:gap-0 w-full sm:w-auto justify-center">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#54172C] border border-[#C5A052] flex items-center justify-center shadow-xs sm:mb-3 flex-shrink-0">
                      <User className="w-4 h-4 text-[#E8D4A4]" />
                    </div>

                    <div className="text-left sm:text-center">
                      <span className="block font-cinzel text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] font-semibold text-[#A17C43]">
                        {person.relation}
                      </span>
                      <h3 className="font-cormorant text-xl sm:text-2xl font-bold text-[#721F37] leading-tight mt-0.5">
                        {person.name}
                      </h3>
                      <p className="font-montserrat text-[11px] sm:text-xs font-medium text-[#49352E] tracking-wide mt-0.5 sm:mt-1.5">
                        {shownPhone}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Compact Call & WhatsApp Action Buttons */}
                <div className="relative z-10 w-full flex items-center justify-center gap-2.5 mt-3.5 sm:mt-4 pt-3 border-t border-[#E8D4A4]/65">
                  <a
                    href={telHref}
                    aria-label={`Call ${person.name} (${person.relation}) at ${shownPhone}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[38px] rounded-full bg-[#64152F] hover:bg-[#721F37] text-[#FFF6E9] border border-[#C5A052]/70 hover:border-[#E8D4A4] font-montserrat text-[10px] uppercase tracking-[0.15em] font-semibold transition-all duration-200 active:scale-[0.98]"
                  >
                    <Phone className="w-3 h-3 text-[#E8D4A4] flex-shrink-0" />
                    <span>Call</span>
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${person.name} (${person.relation}) at ${shownPhone}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[38px] rounded-full bg-[#FFF6E9] hover:bg-[#54172C] text-[#54172C] hover:text-[#FFF6E9] border border-[#C5A052]/80 font-montserrat text-[10px] uppercase tracking-[0.15em] font-semibold transition-all duration-200 active:scale-[0.98]"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#B58A3B] flex-shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
