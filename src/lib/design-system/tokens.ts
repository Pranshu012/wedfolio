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
    personality: 'Vibrant modern Indian festive couture: jewel Rani pink, peacock emerald, celebration gold, and sunlit ivory',
    colors: {
      primary: '#B82358',        // Vibrant Royal Rani
      primaryDeep: '#8C1643',    // Deep Sindoor Crimson (Display Headings)
      secondary: '#0E4D45',      // Jewel Peacock Emerald
      accent: '#C8922A',         // Rich Celebration Gold
      accentLight: '#F3D37A',    // Luminous Gold Highlight
      background: '#FFF9F2',     // Sunlit Warm Alabaster
      surface: '#FFFFFF',        // Crisp Pearl Surface
      surfaceBlush: '#FDF3EA',   // Warm Petal Tint
      border: '#EADBC8',         // Champagne Hairline Border
      text: '#3A2329',           // Rich Espresso Plum
      textMuted: '#5E464D',      // Soft Plum Ink
    },
    borders: {
      subtle: '1px solid #EADBC8',
      standard: '1px solid rgba(200, 146, 42, 0.5)',
      prominent: '2px solid rgba(184, 35, 88, 0.75)',
      radius: '1.25rem',
      radiusSm: '0.75rem',
    },
    shadows: {
      ambient: '0 8px 25px -8px rgba(140, 22, 67, 0.08)',
      card: '0 14px 36px -12px rgba(140, 22, 67, 0.12)',
      glow: '0 0 18px rgba(200, 146, 42, 0.28)',
    },
    typography: {
      heading: 'Cinzel, Georgia, serif',
      body: 'Cormorant Garamond, Georgia, serif',
      accent: 'Great Vibes, cursive',
    },
  },
} as const;
