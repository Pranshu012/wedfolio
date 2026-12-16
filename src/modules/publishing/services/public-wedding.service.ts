import { createPublicClient } from '../../../lib/supabase/public.ts';
import {
  PublicWeddingSnapshotSchema,
  PublicThemeConfigSchema,
  type PublicWeddingSnapshot,
  type PublicThemeConfig,
} from '../domain/public-snapshot.schema.ts';

export interface PublicWeddingData {
  slug: string;
  templateId: string;
  templateVersion: string;
  content: PublicWeddingSnapshot;
  theme: PublicThemeConfig;
  publishedAt: string;
}

// Fallback seed data for local preview and development
export const SHREYA_PRANSHU_FALLBACK: PublicWeddingData = {
  slug: 'shreya-pranshu',
  templateId: 'palace-garden',
  templateVersion: '1.0.0',
  theme: {
    primaryColor: '#B82358',
    secondaryColor: '#0E4D45',
    accentColor: '#C8922A',
    backgroundColor: '#FFF9F2',
    fontHeading: 'Cinzel, Georgia, serif',
    fontBody: 'Cormorant Garamond, serif',
    fontScript: 'Great Vibes, cursive',
  },
  publishedAt: new Date().toISOString(),
  content: {
    weddingTitle: 'The Royal Wedding of Shreya & Pranshu',
    slug: 'shreya-pranshu',
    eventDate: '2027-01-31',
    eventStartTime: '18:00',
    timezone: 'Asia/Kolkata',
    couple: {
      bride: {
        fullName: 'Shreya',
        bio: 'Graceful, composed, and deeply rooted in family. She brings warmth, clarity, and a quiet strength to everything she does.',
        avatarUrl: '/static/shreya-portrait.webp',
      },
      groom: {
        fullName: 'Pranshu',
        bio: 'Full of energy and curiosity, he embraces new beginnings, takes initiative, and finds joy in exploring new possibilities.',
        avatarUrl: '/static/pranshu-portrait.webp',
      },
      story: 'It would mean so much to have you with us as we celebrate this special occasion. We look forward to sharing these moments with you.',
    },
    family: [
      {
        name: 'Sunil & Rita Jain',
        relation: 'Parents of the Bride',
        side: 'bride',
      },
      {
        name: 'Neelam & Sangeeta Jain',
        relation: 'Parents of the Groom',
        side: 'groom',
      },
    ],
    schedule: [
      {
        id: 'haldi',
        name: 'Haldi Ki Rasam',
        date: '2027-01-28',
        startTime: '11:30 AM – Haldi Ceremony',
        venueName: 'Gomatesh Parisar, Kalinjara',
        directionsUrl: 'https://maps.app.goo.gl/KChaRi1Vi34A7NxdA',
        description:
          'A beautiful morning filled with haldi, laughter, family blessings and joyful moments as the wedding celebrations begin.',
      },
      {
        id: 'mehendi-sangeet',
        name: 'Mehndi, Music & Masti',
        date: '2027-01-29',
        startTime: '6:30 PM – Mehndi Rasam & Sangeet Sandhya',
        venueName: 'Our Residence, Kalinjara',
        directionsUrl: 'https://maps.app.goo.gl/KChaRi1Vi34A7NxdA',
        description:
          'An evening of beautiful mehndi, music, laughter and unforgettable family memories.',
      },
      {
        id: 'mamaji-mayra',
        name: 'Mamaji Ka Mayra & Binola',
        date: '2027-01-30',
        startTime: '6:30 PM – Mamaji Ka Mayra',
        activities: ['6:30 PM – Mamaji Ka Mayra', '7:15 PM – Binola'],
        venueName: 'Our Residence, Kalinjara',
        directionsUrl: 'https://maps.app.goo.gl/KChaRi1Vi34A7NxdA',
        description:
          "Celebrating the special bond of family, Mama's love and the beautiful traditions that bring everyone together.",
      },
      {
        id: 'shubh-vivah',
        name: 'Shubh Vivah',
        date: '2027-01-31',
        startTime: '6:15 PM – Shubh Lagna',
        venueName: 'Gokul Vatika, Sabla',
        directionsUrl: 'https://maps.app.goo.gl/tNE9oLkLeHanGZeh7',
        description:
          'Two hearts, two families and one beautiful forever. Join us as we celebrate the beginning of our new journey together.',
      },
      {
        id: 'reception',
        name: 'Aashirwad & Reception',
        date: '2027-02-01',
        startTime: '4:30 PM onwards – Reception & Blessings',
        venueName: 'Gomatesh Parisar, Kalinjara',
        directionsUrl: 'https://maps.app.goo.gl/KChaRi1Vi34A7NxdA',
        description:
          'An evening of love, blessings and celebrations with our favourite people as we begin our new chapter together.',
      },
    ],
    isVenueEnabled: true,
    venue: {
      name: 'Gomatesh Parisar',
      address: 'Kalinjara, Rajasthan, India',
      city: 'Kalinjara',
      state: 'Rajasthan',
      googleMapsEmbedUrl:
        'https://www.google.com/maps?q=23.3507186,74.3088879&z=16&hl=en&output=embed',
      directionsUrl: 'https://maps.app.goo.gl/h376rwP5wXJUighd9',
      coordinates: {
        lat: 23.3507186,
        lng: 74.3088879,
      },
    },
    contacts: [
      {
        id: 'groom',
        name: 'Pranshu',
        relation: 'Groom',
        phone: '+919588823762',
        displayPhone: '+91 95888 23762',
      },
      {
        id: 'groom-father',
        name: 'Neelam Jain',
        relation: "Groom's Father",
        phone: '+919413946669',
        displayPhone: '+91 94139 46669',
      },
      {
        id: 'groom-uncle',
        name: 'Arun Jain',
        relation: "Groom's Uncle",
        phone: '+917043168587',
        displayPhone: '+91 70431 68587',
      },
    ],
    gallery: [
      {
        url: '/static/gallery-1.webp',
        caption: 'Written in gold & grace',
        aspectRatio: '4:5',
      },
      {
        url: '/static/gallery-2.webp',
        caption: 'Rhythm, laughter & celebration',
        aspectRatio: '4:5',
      },
      {
        url: '/static/gallery-3.webp',
        caption: 'Warmth & endless smiles',
        aspectRatio: '4:5',
      },
      {
        url: '/static/gallery-4.webp',
        caption: 'Sunlit terrace afternoons',
        aspectRatio: '4:5',
      },
      {
        url: '/static/gallery-5.webp',
        caption: 'Hand in hand into forever',
        aspectRatio: '4:5',
      },
      {
        url: '/static/gallery-6.webp',
        caption: 'Moments of quiet joy',
        aspectRatio: '4:5',
      },
      {
        url: '/static/gallery-7.webp',
        caption: 'Lakeside evening glow',
        aspectRatio: '4:5',
      },
      {
        url: '/static/gallery-8.webp',
        caption: 'Together under green canopies',
        aspectRatio: '4:5',
      },
      {
        url: '/static/gallery-9.webp',
        caption: 'Walking side by side',
        aspectRatio: '4:5',
      },
    ],
    interactive: {
      envelopeSealText: 'S & P',
      scratchDateText: 'Save The Date: 31 January 2027',
      backgroundMusicUrl: '/audio/mangal-rang.mp3',
      musicTitle: 'Mangal Rang',
    },
  },
};

/**
 * Fetches the active published wedding snapshot by slug.
 * Safely parses the content and theme using Zod schemas.
 */
export async function getPublishedWeddingBySlug(
  slug: string
): Promise<PublicWeddingData | null> {
  try {
    const supabase = createPublicClient();

    // Query the restricted public view or RPC function
    const { data, error } = await supabase
      .from('public_wedding_view')
      .select('slug, template_id, template_version, content, theme, published_at')
      .eq('slug', slug)
      .single();

    if (error || !data) {
      // If remote Supabase is not connected or record not found, fallback for shreya-pranshu
      if (slug === 'shreya-pranshu') {
        return SHREYA_PRANSHU_FALLBACK;
      }
      return null;
    }

    const validatedContent = PublicWeddingSnapshotSchema.parse(data.content);
    const validatedTheme = PublicThemeConfigSchema.parse(data.theme);

    return {
      slug: data.slug,
      templateId: data.template_id,
      templateVersion: data.template_version,
      content: validatedContent,
      theme: validatedTheme,
      publishedAt: data.published_at,
    };
  } catch (error) {
    console.warn(`[getPublishedWeddingBySlug] Falling back for slug "${slug}":`, error);
    if (slug === 'shreya-pranshu') {
      return SHREYA_PRANSHU_FALLBACK;
    }
    return null;
  }
}
