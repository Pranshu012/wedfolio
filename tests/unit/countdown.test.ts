import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  computeTimeRemaining,
  formatEventTime12h,
  getTargetTimestampMs,
  parseWeddingDateParts,
} from '../../src/lib/date-utils.ts';
import { SHREYA_PRANSHU_FALLBACK } from '../../src/modules/publishing/services/public-wedding.service.ts';

describe('Wedding Countdown & Date Formatting Utilities', () => {
  it('parses YYYY-MM-DD without local timezone shift', () => {
    const parts = parseWeddingDateParts('2027-01-31');
    assert.equal(parts.day, 31);
    assert.equal(parts.monthName, 'January');
    assert.equal(parts.year, 2027);
    assert.equal(parts.dateLine1, '31 January');
    assert.equal(parts.dateLine2, '2027');
    assert.equal(parts.fullDate, '31 January 2027');
    assert.equal(parts.monthYear, 'January 2027');
  });

  it('formats 24-hour times to 12-hour clock strings', () => {
    assert.equal(formatEventTime12h('18:00'), '06:00 PM');
    assert.equal(formatEventTime12h('09:30'), '09:30 AM');
    assert.equal(formatEventTime12h('00:15'), '12:15 AM');
  });

  it('computes exact IST (Asia/Kolkata UTC+05:30) target epoch timestamp', () => {
    // 2027-01-31 18:00 IST == 2027-01-31 12:30 UTC
    const targetMs = getTargetTimestampMs('2027-01-31', '18:00', 'Asia/Kolkata');
    assert.equal(targetMs, Date.UTC(2027, 0, 31, 12, 30, 0));
  });

  it('calculates remaining days, hours, minutes, seconds for future wedding date', () => {
    const targetMs = getTargetTimestampMs(
      SHREYA_PRANSHU_FALLBACK.content.eventDate,
      SHREYA_PRANSHU_FALLBACK.content.eventStartTime,
      SHREYA_PRANSHU_FALLBACK.content.timezone
    );
    // Simulated Dec 15, 2026 12:00:00 IST (06:30 UTC) -> 47d 6h remaining
    const nowMs = Date.UTC(2026, 11, 15, 6, 30, 0);
    const remaining = computeTimeRemaining(targetMs, nowMs);
    assert.equal(remaining.isPast, false);
    assert.equal(remaining.days, 47);
    assert.equal(remaining.hours, 6);
    assert.equal(remaining.minutes, 0);
    assert.equal(remaining.seconds, 0);
  });

  it('marks countdown as past once target timestamp is reached', () => {
    const targetMs = Date.UTC(2027, 0, 31, 12, 30, 0);
    const remaining = computeTimeRemaining(targetMs, targetMs + 1000);
    assert.equal(remaining.isPast, true);
    assert.equal(remaining.days, 0);
  });
});
