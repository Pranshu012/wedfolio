import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  SHREYA_PRANSHU_FALLBACK,
  SHREYA_BRIDE_FALLBACK,
  getFallbackWeddingBySlug,
} from '../../src/modules/publishing/services/public-wedding.service.ts';
import {
  PublicWeddingSnapshotSchema,
  PublicThemeConfigSchema,
} from '../../src/modules/publishing/domain/public-snapshot.schema.ts';

describe('Wedding Side Segregation (Pranshu Groom vs Shreya Bride Routes)', () => {
  it('validates both groom and bride side fallback snapshots against Zod schemas', () => {
    const groomContent = PublicWeddingSnapshotSchema.parse(SHREYA_PRANSHU_FALLBACK.content);
    const brideContent = PublicWeddingSnapshotSchema.parse(SHREYA_BRIDE_FALLBACK.content);
    PublicThemeConfigSchema.parse(SHREYA_PRANSHU_FALLBACK.theme);
    PublicThemeConfigSchema.parse(SHREYA_BRIDE_FALLBACK.theme);

    assert.equal(groomContent.slug, 'shreya-pranshu');
    assert.equal(brideContent.slug, 'shreya');
  });

  it('keeps groom-side functions, venue, and contacts isolated from bride-side until provided', () => {
    assert.equal(SHREYA_PRANSHU_FALLBACK.content.schedule.length, 5);
    assert.equal(SHREYA_PRANSHU_FALLBACK.content.isVenueEnabled, true);
    assert.equal(SHREYA_PRANSHU_FALLBACK.content.contacts.length, 3);

    // Bride side retains verified shared Shubh Vivah and does not leak groom-only Kalinjara venue/contacts
    assert.equal(SHREYA_BRIDE_FALLBACK.content.schedule.length, 1);
    assert.equal(SHREYA_BRIDE_FALLBACK.content.schedule[0]?.id, 'shubh-vivah');
    assert.equal(SHREYA_BRIDE_FALLBACK.content.isVenueEnabled, false);
    assert.equal(SHREYA_BRIDE_FALLBACK.content.contacts.length, 0);
  });

  it('resolves both shreya-pranshu and shreya via getFallbackWeddingBySlug and rejects unknown slugs', () => {
    const groom = getFallbackWeddingBySlug('shreya-pranshu');
    const bride = getFallbackWeddingBySlug('shreya');
    const unknown = getFallbackWeddingBySlug('non-existent-slug');

    assert.equal(groom?.slug, 'shreya-pranshu');
    assert.equal(bride?.slug, 'shreya');
    assert.equal(unknown, null);
  });
});
