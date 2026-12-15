/**
 * Centralized Design System Tokens for Wedfolio
 * Enforces visual hierarchy, spacing, typography, and theme personality.
 */

export const THEME_TOKENS = {
  royalHeritage: {
    name: 'Royal Heritage',
    personality: 'Ceremonial, regal, structured, luxurious',
    colors: {
      primary: '#5B0E2D',        // Imperial Burgundy
      secondary: '#0B3C2D',      // Royal Emerald
      accent: '#D4AF37',         // Warm Antique Gold
      accentLight: '#F3D794',    // Pale Antique Gold
      accentDark: '#AA7D19',     // Deep Bronze Gold
      background: '#FDFBF7',     // Warm Ivory
      surface: '#FAF4E8',        // Ivory Parchment Surface
      deepBg: '#1F030E',         // Midnight Burgundy
      text: '#1C1917',           // Stone 900
      textMuted: '#57534E',      // Stone 600
    },
    borders: {
      subtle: '1px solid rgba(212, 175, 55, 0.35)',
      standard: '1px solid rgba(212, 175, 55, 0.6)',
      prominent: '2px solid rgba(212, 175, 55, 0.85)',
      radius: '1rem',            // rounded-2xl
      radiusSm: '0.75rem',       // rounded-xl
    },
    shadows: {
      ambient: '0 10px 30px -10px rgba(91, 14, 45, 0.08)',
      card: '0 14px 40px -12px rgba(91, 14, 45, 0.12)',
      glow: '0 0 20px rgba(212, 175, 55, 0.35)',
    },
    typography: {
      heading: 'Cinzel, Georgia, serif',
      body: 'Cormorant Garamond, Georgia, serif',
      accent: 'Great Vibes, cursive',
    },
  },
  palaceGarden: {
    name: 'Palace Garden',
    personality: 'Contemporary Indian festive luxury: modern, vibrant, warm, and editorial',
    colors: {
      primary: '#C83252',        // Vibrant Raspberry
      secondary: '#145E5B',      // Deep Teal
      coral: '#EF654A',          // Festive Coral
      accent: '#E8AC36',         // Marigold
      background: '#FFF4E8',     // Warm Ivory
      surface: '#FFFBF5',        // Secondary Ivory Surface
      border: '#E8D8C8',         // Subtle Warm Border
      text: '#302A2A',           // Warm Charcoal
      textMuted: '#5B504C',      // Soft Warm Charcoal
    },
    borders: {
      subtle: '1px solid #E8D8C8',
      standard: '1px solid rgba(232, 172, 54, 0.5)',
      prominent: '2px solid rgba(200, 50, 82, 0.75)',
      radius: '1.25rem',
      radiusSm: '0.75rem',
    },
    shadows: {
      ambient: '0 8px 25px -8px rgba(48, 42, 42, 0.06)',
      card: '0 12px 32px -10px rgba(48, 42, 42, 0.09)',
      glow: '0 0 16px rgba(232, 172, 54, 0.28)',
    },
    typography: {
      heading: 'Cinzel, Georgia, serif',
      body: 'Cormorant Garamond, Georgia, serif',
      accent: 'Great Vibes, cursive',
    },
  },
} as const;
