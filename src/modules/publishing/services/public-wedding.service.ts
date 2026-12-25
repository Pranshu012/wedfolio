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

const SHARED_THEME: PublicThemeConfig = {
  primaryColor: '#B82358',
  secondaryColor: '#0E4D45',
  accentColor: '#C8922A',
  backgroundColor: '#FFF9F2',
  fontHeading: 'Cinzel, Georgia, serif',
  fontBody: 'Cormorant Garamond, serif',
  fontScript: 'Great Vibes, cursive',
};

const SHARED_COUPLE: PublicWeddingSnapshot['couple'] = {
  bride: {
    fullName: 'Shreya',
    bio: 'Graceful, composed, and deeply rooted in family. She brings warmth, clarity, and a quiet strength to everything she does.',
    avatarUrl: '/static/shreya-portrait-2.webp',
  },
  groom: {
    fullName: 'Pranshu',
    bio: 'Full of energy and curiosity, he embraces new beginnings, takes initiative, and finds joy in exploring new possibilities.',
    avatarUrl: '/static/pranshu-portrait-2.webp',
  },
  story:
    'It would mean so much to have you with us as we celebrate this special occasion. We look forward to sharing these moments with you.',
};

const SHARED_FAMILY: PublicWeddingSnapshot['family'] = [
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
];

const SHARED_SHUBH_VIVAH_EVENT: PublicWeddingSnapshot['schedule'][number] = {
  id: 'shubh-vivah',
  name: 'Shubh Vivah',
  date: '2027-01-31',
  startTime: '6:15 PM – Shubh Lagna',
  venueName: 'Gokul Vatika, Sabla, Dungarpur',
  directionsUrl: 'https://maps.app.goo.gl/tNE9oLkLeHanGZeh7',
  description:
    'Two hearts, two families and one beautiful forever. Join us as we celebrate the beginning of our new journey together.',
};

const SHARED_GALLERY: PublicWeddingSnapshot['gallery'] = [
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
];

const SHARED_INTERACTIVE: PublicWeddingSnapshot['interactive'] = {
  envelopeSealText: 'S & P',
  invocationText: '|| श्री आदिनाथाय नमः ||',
  scratchDateText: 'Save The Date: 31 January 2027',
  backgroundMusicUrl: '/audio/mangal-rang.mp3',
  musicTitle: 'Mangal Rang',
};

// Groom side fallback seed data served at /, /pranshu, and /w/pranshu
export const SHREYA_PRANSHU_FALLBACK: PublicWeddingData = {
  slug: 'pranshu',
  templateId: 'palace-garden',
  templateVersion: '1.0.0',
  theme: SHARED_THEME,
  publishedAt: '2026-12-17T00:00:00.000Z',
  content: {
    weddingTitle: 'The Royal Wedding of Pranshu & Shreya',
    slug: 'pranshu',
    eventDate: '2027-01-31',
    eventStartTime: '18:00',
    timezone: 'Asia/Kolkata',
    couple: SHARED_COUPLE,
    family: SHARED_FAMILY,
    schedule: [
      {
        id: 'haldi',
        name: 'Haldi Ki Rasam',
        date: '2027-01-28',
        startTime: '11:30 AM – Haldi Ceremony',
        venueName: 'Gomatesh Parisar, Kalinjara, Banswara',
        directionsUrl: 'https://maps.app.goo.gl/KChaRi1Vi34A7NxdA',
        description:
          'A beautiful morning filled with haldi, laughter, family blessings and joyful moments as the wedding celebrations begin.',
      },
      {
        id: 'mehendi-sangeet',
        name: 'Mehndi, Music & Masti',
        date: '2027-01-29',
        startTime: '6:30 PM – Mehndi Rasam & Sangeet Sandhya',
        venueName: 'Our Residence, Kalinjara, Banswara',
        directionsUrl: 'https://maps.app.goo.gl/KChaRi1Vi34A7NxdA',
        description:
          'An evening of beautiful mehndi, music, laughter and unforgettable family memories.',
      },
      {
        id: 'mamaji-mayra',
        name: 'Mayra and Binola',
        date: '2027-01-30',
        startTime: '6:30 PM – Mamaji Ka Mayra',
        activities: ['6:30 PM – Mamaji Ka Mayra', '7:15 PM – Binola'],
        venueName: 'Our Residence, Kalinjara, Banswara',
        directionsUrl: 'https://maps.app.goo.gl/KChaRi1Vi34A7NxdA',
        description:
          "Celebrating the special bond of family, Mama's love and the beautiful traditions that bring everyone together.",
      },
      SHARED_SHUBH_VIVAH_EVENT,
      {
        id: 'reception',
        name: 'Aashirwad & Reception',
        date: '2027-02-01',
        startTime: '4:30 PM onwards – Reception & Blessings',
        venueName: 'Gomatesh Parisar, Kalinjara, Banswara',
        directionsUrl: 'https://maps.app.goo.gl/KChaRi1Vi34A7NxdA',
        description:
          'An evening of love, blessings and celebrations with our favourite people as we begin our new chapter together.',
      },
    ],
    isVenueEnabled: true,
    venue: {
      name: 'Gomatesh Parisar',
      address: 'Kalinjara, Banswara, Rajasthan – 327606, India',
      city: 'Kalinjara',
      state: 'Banswara, Rajasthan',
      googleMapsEmbedUrl:
        'https://www.google.com/maps?q=23.3507186,74.3088879&z=16&hl=en&output=embed',
      directionsUrl: 'https://maps.app.goo.gl/h376rwP5wXJUighd9',
      coordinates: {
        lat: 23.3507186,
        lng: 74.3088879,
      },
    },
    ceremonialNote: {
      label: 'Ceremonial Note',
      title: 'Baraat Departure',
      message:
        'The Baraat will depart on Sunday, 31st January 2027, at 8:30 AM, proceeding to the residence of Shri Sunil Kumar Ji Kantilal Ji Panchori, Sabla.',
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
        phone: '+919784730831',
        displayPhone: '+91 97847 30831',
      },
    ],
    gallery: SHARED_GALLERY,
    interactive: {
      ...SHARED_INTERACTIVE,
      envelopeSealText: 'P & S',
    },
  },
};

const SABLA_DIRECTIONS_URL = 'https://maps.app.goo.gl/tNE9oLkLeHanGZeh7';

// Bride side fallback seed data served at /shreya and /w/shreya.
export const SHREYA_BRIDE_FALLBACK: PublicWeddingData = {
  slug: 'shreya',
  templateId: 'palace-garden',
  templateVersion: '1.0.0',
  theme: SHARED_THEME,
  publishedAt: '2026-12-17T00:00:00.000Z',
  content: {
    weddingTitle: 'The Royal Wedding of Shreya & Pranshu',
    slug: 'shreya',
    eventDate: '2027-01-31',
    eventStartTime: '18:00',
    timezone: 'Asia/Kolkata',
    couple: SHARED_COUPLE,
    family: SHARED_FAMILY,
    schedule: [
      {
        id: 'bride-haldi-mehndi',
        name: 'Haldi & Mehndi Sandhya',
        date: '2027-01-29',
        startTime: '9:00 AM – Haldi Ki Rasam',
        activities: [
          '9:00 AM – Haldi Ki Rasam (Gokul Vatika)',
          '6:00 PM – Mehndi Sandhya (Our Residence)',
        ],
        venueName: 'Gokul Vatika & Our Residence, Sabla, Dungarpur',
        directionsUrl: SABLA_DIRECTIONS_URL,
        description:
          'A radiant morning filled with sacred turmeric blessings and family warmth, flowing into an evening of intricate mehndi, music, and joyful celebration.',
      },
      {
        id: 'bride-dev-darshan-mayra-binola',
        name: 'Dev Darshan, Mayra & Binola',
        date: '2027-01-30',
        startTime: '8:00 AM – Dev Darshan',
        activities: [
          '8:00 AM – Dev Darshan',
          '1:00 PM – Mayra Ceremony',
          '6:00 PM – Binola Celebration',
        ],
        venueName: 'Our Residence, Sabla, Dungarpur',
        directionsUrl: SABLA_DIRECTIONS_URL,
        description:
          "A sacred morning of prayers and Dev Darshan, followed by the heartfelt warmth of Mayra blessings and an enchanting evening of Binola festivities.",
      },
      {
        id: 'bride-lagan-vivah-reception',
        name: 'Lagan, Shubh Vivah & Reception',
        date: '2027-01-31',
        startTime: '9:00 AM – Lagan Ceremony',
        activities: [
          '9:00 AM – Lagan Ceremony',
          '6:00 PM – Wedding & Reception',
        ],
        venueName: 'Gokul Vatika, Sabla, Dungarpur',
        directionsUrl: SABLA_DIRECTIONS_URL,
        description:
          'From the auspicious morning Lagan to an unforgettable evening of sacred wedding vows, celebration, and cherished blessings.',
      },
    ],
    isVenueEnabled: true,
    venue: {
      name: 'Gokul Vatika',
      address: 'Sabla, Dungarpur, Rajasthan – 314022, India',
      city: 'Sabla',
      state: 'Dungarpur, Rajasthan',
      googleMapsEmbedUrl:
        'https://www.google.com/maps?q=23.8445655,74.1784703&z=16&hl=en&output=embed',
      directionsUrl: SABLA_DIRECTIONS_URL,
      coordinates: {
        lat: 23.8445655,
        lng: 74.1784703,
      },
    },
    contacts: [
      {
        id: 'bride-father',
        name: 'Sunil Jain',
        relation: "Bride's Father",
        phone: '+919166110247',
        displayPhone: '+91 91661 10247',
      },
      {
        id: 'bride-brother',
        name: 'Prekshit Jain',
        relation: "Bride's Brother",
        phone: '+919571317141',
        displayPhone: '+91 95713 17141',
      },
    ],
    gallery: SHARED_GALLERY,
    interactive: {
      ...SHARED_INTERACTIVE,
      invocationText: '|| श्री नेमिनाथाय नमः ||',
    },
  },
};

const FALLBACK_WEDDINGS_BY_SLUG: Record<string, PublicWeddingData> = {
  pranshu: SHREYA_PRANSHU_FALLBACK,
  shreya: SHREYA_BRIDE_FALLBACK,
};

/**
 * Returns true when the slug corresponds to Pranshu's (groom-first) version.
 */
export function isGroomSideSlug(slug?: string): boolean {
  return slug === 'pranshu' || slug === 'shreya-pranshu';
}

/**
 * Resolves local/static wedding snapshot data for a configured route slug.
 */
export function getFallbackWeddingBySlug(slug: string): PublicWeddingData | null {
  return FALLBACK_WEDDINGS_BY_SLUG[slug] ?? null;
}

/**
 * Fetches the active published wedding snapshot by slug.
 * Safely parses the content and theme using Zod schemas.
 */
export async function getPublishedWeddingBySlug(
  slug: string
): Promise<PublicWeddingData | null> {
  if (process.env.GITHUB_ACTIONS) {
    return getFallbackWeddingBySlug(slug);
  }

  try {
    const supabase = createPublicClient();

    // Query the restricted public view or RPC function
    const { data, error } = await supabase
      .from('public_wedding_view')
      .select('slug, template_id, template_version, content, theme, published_at')
      .eq('slug', slug)
      .single();

    if (error || !data) {
      return getFallbackWeddingBySlug(slug);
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
    return getFallbackWeddingBySlug(slug);
  }
}
