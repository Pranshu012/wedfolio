import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  SHREYA_PRANSHU_FALLBACK,
  SHREYA_BRIDE_FALLBACK,
} from '../../src/modules/publishing/services/public-wedding.service.ts';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  buildItineraryPdfFilename,
  buildWeddingSharePayload,
} from '../../src/lib/social.ts';

describe('Wedding Share, PDF Filename & Instagram Integration', () => {
  it('exposes the exact couple Instagram handle and profile URL', () => {
    assert.equal(INSTAGRAM_HANDLE, '@the.little.us01');
    assert.equal(INSTAGRAM_URL, 'https://www.instagram.com/the.little.us01/');
  });

  it('generates distinct side-ordered PDF filenames', () => {
    assert.equal(
      buildItineraryPdfFilename(SHREYA_PRANSHU_FALLBACK.content),
      'Pranshu-Shreya-Wedding-Itinerary.pdf'
    );
    assert.equal(
      buildItineraryPdfFilename(SHREYA_BRIDE_FALLBACK.content),
      'Shreya-Pranshu-Wedding-Itinerary.pdf'
    );
  });

  it('builds side-specific WhatsApp share payloads preserving invocation, venue, and Instagram link', () => {
    const groomShare = buildWeddingSharePayload(
      SHREYA_PRANSHU_FALLBACK.content,
      'https://pranshu012.github.io/wedfolio/pranshu'
    );
    assert.equal(groomShare.coupleNames, 'Pranshu & Shreya');
    assert.ok(groomShare.text.includes('|| श्री आदिनाथाय नमः ||'));
    assert.ok(groomShare.text.includes('Gomatesh Parisar'));
    assert.ok(groomShare.whatsappHref.includes(encodeURIComponent(INSTAGRAM_URL)));

    const brideShare = buildWeddingSharePayload(
      SHREYA_BRIDE_FALLBACK.content,
      'https://pranshu012.github.io/wedfolio/shreya'
    );
    assert.equal(brideShare.coupleNames, 'Shreya & Pranshu');
    assert.ok(brideShare.text.includes('|| श्री नेमिनाथाय नमः ||'));
    assert.ok(brideShare.text.includes('Gokul Vatika'));
    assert.ok(brideShare.whatsappHref.includes(encodeURIComponent('https://pranshu012.github.io/wedfolio/shreya')));
  });
});
