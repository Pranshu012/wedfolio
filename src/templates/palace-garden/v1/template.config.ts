import type { TemplateMetadata, PublicThemeConfig } from '../../../modules/templates/domain/template-contract.ts';

export const palaceGardenMetadata: TemplateMetadata = {
  id: 'palace-garden',
  name: 'Palace Garden',
  version: '1.0.0',
  category: 'garden',
  description: 'An exquisite illustrated Indian wedding invitation template featuring warm ivory parchment, soft watercolor pink roses, muted sage foliage, traditional sandstone palace pavilions, and regal peacocks.',
  supportedSections: [
    'envelope-hero',
    'scratch-date',
    'couple-story',
    'family-introductions',
    'event-schedule',
    'photo-gallery',
    'wedding-countdown',
    'venue-map',
    'interactive-audio',
  ],
};

export const palaceGardenDefaultTheme: PublicThemeConfig = {
  primaryColor: '#B82358',     // Vibrant Royal Rani
  secondaryColor: '#0E4D45',   // Jewel Peacock Emerald
  accentColor: '#C8922A',      // Celebration Gold
  backgroundColor: '#FFF9F2',  // Sunlit Warm Alabaster
  fontHeading: 'Cinzel, Georgia, serif',
  fontBody: 'Cormorant Garamond, Georgia, serif',
  fontScript: 'Great Vibes, cursive',
};
