import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  PublicWeddingSnapshotSchema,
  PublicVenueSchema,
} from '../../src/modules/publishing/domain/public-snapshot.schema.ts';
import { TemplateVersionNotFoundError } from '../../src/modules/templates/domain/template-errors.ts';
import { royalHeritageMetadata, royalHeritageDefaultTheme } from '../../src/templates/royal-heritage/v1/template.config.ts';
import { palaceGardenMetadata, palaceGardenDefaultTheme } from '../../src/templates/palace-garden/v1/template.config.ts';
import { SHREYA_PRANSHU_FALLBACK } from '../../src/modules/publishing/services/public-wedding.service.ts';

describe('Public Wedding Snapshot Schema Validation', () => {
  it('successfully validates the Shreya & Pranshu seeded snapshot', () => {
    const parsed = PublicWeddingSnapshotSchema.parse(SHREYA_PRANSHU_FALLBACK.content);
    assert.equal(parsed.slug, 'pranshu');
    assert.equal(parsed.couple.bride.fullName, 'Shreya');
    assert.equal(parsed.couple.groom.fullName, 'Pranshu');
    assert.equal(parsed.eventDate, '2027-01-31');
    assert.equal(parsed.timezone, 'Asia/Kolkata');
  });

  it('rejects wedding snapshot with invalid date format', () => {
    assert.throws(
      () => {
        PublicWeddingSnapshotSchema.parse({
          ...SHREYA_PRANSHU_FALLBACK.content,
          eventDate: '12-12-2026', // invalid, must be YYYY-MM-DD
        });
      },
      /Date must be YYYY-MM-DD/
    );
  });

  it('allows venue to be omitted when isVenueEnabled is false', () => {
    const withoutVenue = {
      ...SHREYA_PRANSHU_FALLBACK.content,
      isVenueEnabled: false,
      venue: undefined,
    };
    const parsed = PublicWeddingSnapshotSchema.parse(withoutVenue);
    assert.equal(parsed.isVenueEnabled, false);
    assert.equal(parsed.venue, undefined);
  });

  it('validates venue coordinates and map URLs when venue is present', () => {
    const venue = PublicVenueSchema.parse(SHREYA_PRANSHU_FALLBACK.content.venue);
    assert.equal(venue.city, 'Kalinjara');
    assert.equal(venue.name, 'Gomatesh Parisar');
    assert.equal(venue.address, 'Kalinjara, Banswara, Rajasthan – 327606, India');
    assert.equal(venue.directionsUrl, 'https://maps.app.goo.gl/h376rwP5wXJUighd9');
    assert.ok(venue.googleMapsEmbedUrl.includes('23.3507186'));
    assert.ok(venue.googleMapsEmbedUrl.includes('74.3088879'));
    assert.ok(venue.googleMapsEmbedUrl.startsWith('https://'));
  });

  it('assigns accurate Google Maps directions URLs to every wedding function', () => {
    const byId = new Map(
      SHREYA_PRANSHU_FALLBACK.content.schedule.map((e) => [e.id, e])
    );
    assert.equal(byId.get('haldi')?.directionsUrl, 'https://maps.app.goo.gl/KChaRi1Vi34A7NxdA');
    assert.equal(byId.get('mehendi-sangeet')?.directionsUrl, 'https://maps.app.goo.gl/KChaRi1Vi34A7NxdA');
    assert.equal(byId.get('mamaji-mayra')?.name, 'Mayra and Binola');
    assert.equal(byId.get('mamaji-mayra')?.directionsUrl, 'https://maps.app.goo.gl/KChaRi1Vi34A7NxdA');
    assert.equal(byId.get('shubh-vivah')?.directionsUrl, 'https://maps.app.goo.gl/tNE9oLkLeHanGZeh7');
    assert.equal(byId.get('reception')?.directionsUrl, 'https://maps.app.goo.gl/KChaRi1Vi34A7NxdA');
  });

  it('provides centralized family contact entries with valid Call and WhatsApp numbers', () => {
    const contacts = SHREYA_PRANSHU_FALLBACK.content.contacts;
    assert.equal(contacts.length, 3);
    assert.equal(contacts[0].phone, '+919588823762');
    assert.equal(contacts[1].phone, '+919413946669');
    assert.equal(contacts[2].phone, '+919784730831');
    assert.equal(contacts[0].name, 'Pranshu');
    assert.equal(contacts[1].name, 'Neelam Jain');
    assert.equal(contacts[2].name, 'Arun Jain');
    assert.equal(contacts[2].relation, "Groom's Uncle");
  });
});

describe('Template Versioning Invariants', () => {
  it('instantiates TemplateVersionNotFoundError with explicit version notice', () => {
    const error = new TemplateVersionNotFoundError('royal-heritage', '2.0.0');
    assert.equal(error.name, 'TemplateVersionNotFoundError');
    assert.ok(error.message.includes('royal-heritage'));
    assert.ok(error.message.includes('2.0.0'));
    assert.ok(error.message.includes('not registered'));
  });

  it('successfully verifies Royal Heritage v1.0.0 template configuration', () => {
    assert.equal(royalHeritageMetadata.id, 'royal-heritage');
    assert.equal(royalHeritageMetadata.version, '1.0.0');
    assert.equal(royalHeritageDefaultTheme.primaryColor, '#5B0E2D');
  });

  it('successfully verifies Palace Garden v1.0.0 template configuration', () => {
    assert.equal(palaceGardenMetadata.id, 'palace-garden');
    assert.equal(palaceGardenMetadata.version, '1.0.0');
    assert.equal(palaceGardenMetadata.category, 'garden');
    assert.equal(palaceGardenDefaultTheme.primaryColor, '#B82358');
    assert.equal(palaceGardenDefaultTheme.backgroundColor, '#FFF9F2');
    assert.equal(palaceGardenDefaultTheme.secondaryColor, '#0E4D45');
  });

  it('enforces Palace Garden as the default and exclusive template for Shreya & Pranshu', () => {
    assert.equal(SHREYA_PRANSHU_FALLBACK.templateId, 'palace-garden');
    assert.equal(SHREYA_PRANSHU_FALLBACK.theme.primaryColor, '#B82358');
    assert.equal(SHREYA_PRANSHU_FALLBACK.theme.backgroundColor, '#FFF9F2');

    // Verify WeddingViewClient does not include ThemeSwitcherPill in guest view
    const viewClientPath = new URL('../../src/app/(guest)/w/[slug]/WeddingViewClient.tsx', import.meta.url).pathname;
    const viewClientSource = readFileSync(viewClientPath, 'utf8');
    assert.ok(!viewClientSource.includes('<ThemeSwitcherPill'), 'ThemeSwitcherPill must not be rendered in guest view');
    assert.ok(viewClientSource.includes("activeTemplateId = 'palace-garden'"), 'Palace Garden must be active template');
  });
});
