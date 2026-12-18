import type { Metadata } from 'next';
import {
  getPublishedWeddingBySlug,
  isGroomSideSlug,
} from '@/modules/publishing/services/public-wedding.service';
import { parseWeddingDateParts } from '@/lib/date-utils';
import { assetUrl } from '@/lib/utils';

export async function buildWeddingMetadata(
  slug: string,
  canonicalPath: string
): Promise<Metadata> {
  const wedding = await getPublishedWeddingBySlug(slug);

  if (!wedding) {
    return {
      title: 'Wedding Invitation Not Found',
      description: 'The requested wedding website could not be located.',
    };
  }

  const isGroomFirst = isGroomSideSlug(slug);
  const coupleNames = isGroomFirst
    ? `${wedding.content.couple.groom.fullName} & ${wedding.content.couple.bride.fullName}`
    : `${wedding.content.couple.bride.fullName} & ${wedding.content.couple.groom.fullName}`;
  const formattedDate = parseWeddingDateParts(wedding.content.eventDate).fullDate;
  const venueCity = wedding.content.venue?.city
    ? wedding.content.venue.state
      ? `${wedding.content.venue.city}, ${wedding.content.venue.state}`
      : wedding.content.venue.city
    : 'Kalinjara, Banswara, Rajasthan';
  const shareImageUrl = assetUrl('/share-thumbnail.jpg');

  return {
    title: `${coupleNames} | ${wedding.content.weddingTitle}`,
    description: `Join ${coupleNames} on ${formattedDate} in ${venueCity}. View the wedding celebrations, story, gallery, and venue details.`,
    openGraph: {
      title: `${coupleNames} — Wedding Invitation`,
      description: `Join ${coupleNames} on ${formattedDate} • ${venueCity}.`,
      type: 'website',
      url: canonicalPath,
      images: [
        {
          url: shareImageUrl,
          width: 682,
          height: 682,
          alt: `${coupleNames} Wedding Invitation`,
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${coupleNames} — Wedding Invitation`,
      description: `Join ${coupleNames} on ${formattedDate} • ${venueCity}.`,
      images: [shareImageUrl],
    },
  };
}
