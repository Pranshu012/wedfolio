import type { PublicWeddingSnapshot } from '../modules/publishing/domain/public-snapshot.schema.ts';
import { isGroomSideSlug } from '../modules/publishing/services/public-wedding.service.ts';
import { parseWeddingDateParts } from './date-utils.ts';

export const INSTAGRAM_HANDLE = '@the.little.us01';
export const INSTAGRAM_URL = 'https://www.instagram.com/the.little.us01/';

export interface WeddingSharePayload {
  coupleNames: string;
  title: string;
  text: string;
  url: string;
  whatsappHref: string;
}

/**
 * Formats couple display names matching the active invitation version
 * ("Pranshu & Shreya" on groom version, "Shreya & Pranshu" on bride version).
 */
export function getCoupleDisplayNames(content: PublicWeddingSnapshot): string {
  return isGroomSideSlug(content.slug)
    ? `${content.couple.groom.fullName} & ${content.couple.bride.fullName}`
    : `${content.couple.bride.fullName} & ${content.couple.groom.fullName}`;
}

/**
 * Builds deterministic download filename for the Royal Wedding Itinerary PDF.
 */
export function buildItineraryPdfFilename(content: PublicWeddingSnapshot): string {
  const prefix = isGroomSideSlug(content.slug)
    ? `${content.couple.groom.fullName}-${content.couple.bride.fullName}`
    : `${content.couple.bride.fullName}-${content.couple.groom.fullName}`;
  const sanitized = prefix.replace(/[^a-zA-Z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
  return `${sanitized}-Wedding-Itinerary.pdf`;
}

/**
 * Builds share title, WhatsApp prefill text, and canonical URL for the active wedding page.
 */
export function buildWeddingSharePayload(
  content: PublicWeddingSnapshot,
  pageUrl?: string
): WeddingSharePayload {
  const coupleNames = getCoupleDisplayNames(content);
  const { fullDate } = parseWeddingDateParts(content.eventDate);
  const venueLabel = content.venue
    ? `${content.venue.name}, ${content.venue.city}${content.venue.state ? `, ${content.venue.state}` : ''}`
    : 'Rajasthan, India';
  const resolvedUrl =
    pageUrl ||
    (typeof window !== 'undefined' ? window.location.href : 'https://pranshu012.github.io/wedfolio/');
  const invocation = content.interactive?.invocationText || '|| श्री आदिनाथाय नमः ||';

  const title = `${coupleNames} | Wedding Invitation`;
  const text = `${invocation}\n\nYou are warmly invited to celebrate the wedding of ${coupleNames} on ${fullDate} at ${venueLabel}.\n\nView celebrations, venue & details:`;
  const whatsappText = `${text}\n${resolvedUrl}\n\nMoments & Updates: ${INSTAGRAM_URL}`;

  return {
    coupleNames,
    title,
    text,
    url: resolvedUrl,
    whatsappHref: `https://wa.me/?text=${encodeURIComponent(whatsappText)}`,
  };
}
