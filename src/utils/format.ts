import { differenceInCalendarDays, format, isValid, parseISO } from 'date-fns';
import { Language } from '../types/travel';

const AMHARIC_MONTHS = [
  'ጃንዋሪ',
  'ፌብሩዋሪ',
  'ማርች',
  'ኤፕሪል',
  'ሜይ',
  'ጁን',
  'ጁላይ',
  'ኦገስት',
  'ሴፕቴምበር',
  'ኦክቶበር',
  'ኖቬምበር',
  'ዲሴምበር',
];

export function formatTripDateRange(
  startDate: string,
  endDate: string,
  language: Language = 'en'
): string {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  if (!isValid(start) || !isValid(end)) {
    return language === 'am' ? 'ተለዋዋጭ ቀናት' : 'Flexible dates';
  }

  if (language === 'am') {
    const sMonth = AMHARIC_MONTHS[start.getMonth()];
    const eMonth = AMHARIC_MONTHS[end.getMonth()];
    if (start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth()) {
      return `${sMonth} ${start.getDate()} – ${end.getDate()}, ${start.getFullYear()}`;
    }
    return `${sMonth} ${start.getDate()} – ${eMonth} ${end.getDate()}, ${end.getFullYear()}`;
  }

  const sameYear = start.getFullYear() === end.getFullYear();
  const sameMonth = sameYear && start.getMonth() === end.getMonth();
  if (sameMonth) {
    return `${format(start, 'MMM d')} – ${format(end, 'd, yyyy')}`;
  }
  if (sameYear) {
    return `${format(start, 'MMM d')} – ${format(end, 'MMM d, yyyy')}`;
  }
  return `${format(start, 'MMM d, yyyy')} – ${format(end, 'MMM d, yyyy')}`;
}

export function calculateTripDaysCount(startDate: string, endDate: string): number {
  const start = parseISO(startDate);
  const end = parseISO(endDate);
  if (!isValid(start) || !isValid(end)) return 1;
  const diff = differenceInCalendarDays(end, start) + 1;
  return Math.max(1, Math.min(diff, 30));
}

export function formatCoordinates(coords: [number, number]): string {
  const [lat, lng] = coords;
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(2)}°${latDir}, ${Math.abs(lng).toFixed(2)}°${lngDir}`;
}

export function formatEthiopianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  let local = digits;
  if (local.startsWith('251')) {
    local = local.slice(3);
  } else if (local.startsWith('0')) {
    local = local.slice(1);
  }
  const clean = local.slice(0, 9);
  if (!clean) return '+251 ';
  const p1 = clean.slice(0, 3);
  const p2 = clean.slice(3, 6);
  const p3 = clean.slice(6, 9);
  return ['+251', p1, p2, p3].filter(Boolean).join(' ');
}

export async function shareContent(params: {
  title: string;
  text: string;
  url: string;
}): Promise<'shared' | 'copied' | 'failed'> {
  try {
    if (typeof navigator !== 'undefined' && navigator.share) {
      await navigator.share(params);
      return 'shared';
    }
  } catch {
    // Fall back to clipboard if native share is dismissed or unavailable
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(params.url);
      return 'copied';
    }
  } catch {
    // Fallback below
  }

  try {
    const input = document.createElement('input');
    input.value = params.url;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
    return 'copied';
  } catch {
    return 'failed';
  }
}
