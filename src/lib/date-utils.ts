const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export interface WeddingDateParts {
  day: number;
  monthIndex: number;
  monthName: string;
  year: number;
  dateLine1: string;
  dateLine2: string;
  fullDate: string;
  monthYear: string;
}

export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

/**
 * Parses a YYYY-MM-DD string without local-timezone date shifting.
 */
export function parseWeddingDateParts(eventDate: string): WeddingDateParts {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(eventDate.trim());
  if (!match) {
    return {
      day: 31,
      monthIndex: 0,
      monthName: 'January',
      year: 2027,
      dateLine1: '31 January',
      dateLine2: '2027',
      fullDate: '31 January 2027',
      monthYear: 'January 2027',
    };
  }

  const year = Number(match[1]);
  const monthIndex = Math.max(0, Math.min(11, Number(match[2]) - 1));
  const day = Number(match[3]);
  const monthName = MONTH_NAMES[monthIndex];

  return {
    day,
    monthIndex,
    monthName,
    year,
    dateLine1: `${day} ${monthName}`,
    dateLine2: String(year),
    fullDate: `${day} ${monthName} ${year}`,
    monthYear: `${monthName} ${year}`,
  };
}

const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

/**
 * Formats a YYYY-MM-DD date string to "THURSDAY – 28 JANUARY 2027" without timezone drift.
 */
export function formatEventDayHeader(eventDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(eventDate.trim());
  if (!match) return eventDate;
  const year = Number(match[1]);
  const monthIndex = Math.max(0, Math.min(11, Number(match[2]) - 1));
  const day = Number(match[3]);
  const utcDay = new Date(Date.UTC(year, monthIndex, day)).getUTCDay();
  const weekday = WEEKDAY_NAMES[utcDay].toUpperCase();
  const month = MONTH_NAMES[monthIndex].toUpperCase();
  return `${weekday} – ${String(day).padStart(2, '0')} ${month} ${year}`;
}

/**
 * Formats 24h "HH:mm" into "06:00 PM".
 */
export function formatEventTime12h(time24 = '18:00'): string {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time24.trim());
  if (!match) return time24;

  const hours24 = Number(match[1]);
  const minutes = match[2];
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${String(hours12).padStart(2, '0')}:${minutes} ${period}`;
}

/**
 * Converts a YYYY-MM-DD + HH:mm + IANA timezone into a UTC epoch millisecond timestamp.
 */
export function getTargetTimestampMs(
  eventDate: string,
  eventStartTime = '18:00',
  timezone = 'Asia/Kolkata'
): number {
  const parts = parseWeddingDateParts(eventDate);
  const timeMatch = /^(\d{1,2}):(\d{2})$/.exec(eventStartTime.trim());
  const hour = timeMatch ? Number(timeMatch[1]) : 18;
  const minute = timeMatch ? Number(timeMatch[2]) : 0;

  if (timezone === 'Asia/Kolkata') {
    // IST is fixed UTC+05:30 with no daylight saving transitions
    return Date.UTC(parts.year, parts.monthIndex, parts.day, hour - 5, minute - 30, 0);
  }

  try {
    const utcGuess = new Date(Date.UTC(parts.year, parts.monthIndex, parts.day, hour, minute, 0));
    const tzDate = new Date(utcGuess.toLocaleString('en-US', { timeZone: timezone }));
    const utcDate = new Date(utcGuess.toLocaleString('en-US', { timeZone: 'UTC' }));
    const offsetMs = tzDate.getTime() - utcDate.getTime();
    return utcGuess.getTime() - offsetMs;
  } catch {
    return Date.UTC(parts.year, parts.monthIndex, parts.day, hour, minute, 0);
  }
}

/**
 * Calculates remaining Days, Hours, Minutes, Seconds for countdown display.
 */
export function computeTimeRemaining(
  targetMs: number,
  nowMs: number = Date.now()
): TimeRemaining {
  const difference = targetMs - nowMs;

  if (difference <= 0 || Number.isNaN(difference)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, isPast: false };
}
