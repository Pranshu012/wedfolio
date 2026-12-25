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

    assert.equal(groomContent.slug, 'pranshu');
    assert.equal(groomContent.weddingTitle, 'The Royal Wedding of Pranshu & Shreya');
    assert.equal(groomContent.interactive?.envelopeSealText, 'P & S');
    assert.equal(groomContent.interactive?.invocationText, '|| श्री आदिनाथाय नमः ||');
    assert.equal(brideContent.slug, 'shreya');
    assert.equal(brideContent.weddingTitle, 'The Royal Wedding of Shreya & Pranshu');
    assert.equal(brideContent.interactive?.envelopeSealText, 'S & P');
    assert.equal(brideContent.interactive?.invocationText, '|| श्री नेमिनाथाय नमः ||');
  });

  it('keeps groom-side Kalinjara schedule/venue/contacts isolated from bride-side Sabla schedule/venue', () => {
    assert.equal(SHREYA_PRANSHU_FALLBACK.content.schedule.length, 5);
    assert.equal(SHREYA_PRANSHU_FALLBACK.content.venue?.name, 'Gomatesh Parisar');
    assert.equal(SHREYA_PRANSHU_FALLBACK.content.isVenueEnabled, true);
    assert.equal(SHREYA_PRANSHU_FALLBACK.content.contacts.length, 3);
    assert.ok(
      SHREYA_PRANSHU_FALLBACK.content.ceremonialNote?.message.includes(
        'Shri Sunil Kumar Ji Kantilal Ji Panchori, Sabla'
      )
    );

    // Bride side clubs events into one card per day (29, 30, 31 Jan), Sabla venue, and two family contacts
    assert.equal(SHREYA_BRIDE_FALLBACK.content.ceremonialNote, undefined);
    assert.equal(SHREYA_BRIDE_FALLBACK.content.schedule.length, 3);
    assert.deepEqual(
      SHREYA_BRIDE_FALLBACK.content.schedule.map((e) => [e.date, e.name, e.activities?.length]),
      [
        ['2027-01-29', 'Haldi & Mehndi Sandhya', 2],
        ['2027-01-30', 'Dev Darshan, Mayra & Binola', 3],
        ['2027-01-31', 'Lagan, Shubh Vivah & Reception', 2],
      ]
    );
    for (const event of SHREYA_BRIDE_FALLBACK.content.schedule) {
      assert.equal(event.directionsUrl, 'https://maps.app.goo.gl/tNE9oLkLeHanGZeh7');
    }
    assert.equal(SHREYA_BRIDE_FALLBACK.content.isVenueEnabled, true);
    assert.equal(SHREYA_BRIDE_FALLBACK.content.venue?.name, 'Gokul Vatika');
    assert.equal(SHREYA_BRIDE_FALLBACK.content.venue?.city, 'Sabla');
    assert.equal(
      SHREYA_BRIDE_FALLBACK.content.venue?.address,
      'Sabla, Dungarpur, Rajasthan – 314022, India'
    );
    assert.equal(SHREYA_BRIDE_FALLBACK.content.contacts.length, 2);
    assert.deepEqual(
      SHREYA_BRIDE_FALLBACK.content.contacts.map((c) => [c.name, c.relation, c.phone]),
      [
        ['Sunil Jain', "Bride's Father", '+919166110247'],
        ['Prekshit Jain', "Bride's Brother", '+919571317141'],
      ]
    );
  });

  it('resolves both pranshu and shreya routes cleanly and rejects unknown slugs', () => {
    const groom = getFallbackWeddingBySlug('pranshu');
    const bride = getFallbackWeddingBySlug('shreya');
    const unknown = getFallbackWeddingBySlug('non-existent-slug');

    assert.equal(groom?.slug, 'pranshu');
    assert.equal(bride?.slug, 'shreya');
    assert.equal(unknown, null);
  });
});
