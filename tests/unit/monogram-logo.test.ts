import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

describe('Custom PS Monogram Logo & Seamless Wax Seal Invariants', () => {
  const brandFiles = [
    'public/brand/ps-monogram-gold.png',
    'public/brand/ps-monogram-ivory.png',
    'public/brand/ps-monogram-wine.png',
    'public/brand/ps-monogram-bronze.png',
    'public/brand/ps-monogram-raspberry.png',
    'public/brand/ps-monogram-teal.png',
    'public/brand/ps-monogram-marigold.png',
    'public/brand/ps-monogram-charcoal.png',
    'src/app/icon.png',
    'src/app/favicon.ico',
  ];

  it('verifies all custom PS monogram variants and favicons exist', () => {
    for (const relPath of brandFiles) {
      assert.ok(existsSync(join(process.cwd(), relPath)), `${relPath} must exist`);
    }
  });

  it('uses seamless intact closed seal and symmetric inset clipping when breaking', () => {
    const sealSource = readFileSync(
      join(process.cwd(), 'src/components/interactive/opening-envelope/WaxSealButton.tsx'),
      'utf8'
    );
    assert.ok(sealSource.includes('<CoupleMonogram'), 'WaxSealButton must render CoupleMonogram');
    assert.ok(sealSource.includes('!isBreaking'), 'Must render a single intact seal when closed');
    assert.ok(sealSource.includes("clipPath: 'inset(0 50% 0 0)'"));
    assert.ok(sealSource.includes("clipPath: 'inset(0 0 0 50%)'"));
    assert.ok(!sealSource.includes('w-[200%]'), 'Must not use legacy offset w-[200%] dual halves');
  });

  it('integrates CoupleMonogram / WaxSealButton across Palace Garden, Royal Heritage, and Home', () => {
    const usages = [
      'src/templates/palace-garden/v1/components/PalaceOpeningEnvelope.tsx',
      'src/templates/palace-garden/v1/sections/PalaceFooterSection.tsx',
      'src/components/interactive/opening-envelope/OpeningEnvelope.tsx',
      'src/templates/royal-heritage/v1/sections/HeroEnvelopeSection.tsx',
      'src/templates/royal-heritage/v1/RoyalHeritageTemplate.tsx',
      'src/templates/palace-garden/v1/sections/PalaceHeroSection.tsx',
    ];
    for (const relPath of usages) {
      const content = readFileSync(join(process.cwd(), relPath), 'utf8');
      assert.ok(
        content.includes('CoupleMonogram') || content.includes('WaxSealButton') || content.includes('PalaceOpeningEnvelope'),
        `${relPath} must render the updated monogram/seal`
      );
    }
  });
});
