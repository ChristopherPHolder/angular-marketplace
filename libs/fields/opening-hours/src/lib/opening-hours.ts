import { OpeningHours, openingHoursOverlap } from '@marketplace/toolkit/dates';

/** From Monday to Sunday, as in ISO 8601. */
export const WEEKDAYS: readonly number[] = [1, 2, 3, 4, 5, 6, 7];

function readWeekday(value: unknown): number | undefined {
  return WEEKDAYS.find((one) => one === value);
}

function readClock(value: unknown): string | undefined {
  const time = textIn(value) ?? '';
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time) ? time : undefined;
}

/** The days on which there is something, each of them once. */
export function weekdaysOf(
  entries: readonly { readonly weekday: number }[],
): number[] {
  return WEEKDAYS.filter((day) =>
    entries.some(({ weekday }) => weekday === day),
  );
}

/** `[1, 2, 3, 6]` becomes `[[1, 3], [6, 6]]`. */
export function stretchesOf(days: readonly number[]): [number, number][] {
  const stretches: [number, number][] = [];
  for (const day of days) {
    const last = stretches.at(-1);
    if (last?.[1] === day - 1) last[1] = day;
    else stretches.push([day, day]);
  }
  return stretches;
}

export function nameOfWeekday(
  weekday: number,
  language: string,
  length: 'long' | 'short' = 'long',
): string {
  // The first of January 2024 was a Monday.
  return new Intl.DateTimeFormat(language, {
    weekday: length,
    timeZone: 'UTC',
  }).format(Date.UTC(2024, 0, weekday));
}

/** One entry for each time it opens, so a day with a break has two. */
export function readOpeningHours(
  value: unknown,
): readonly OpeningHours[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const hours = value.flatMap((one): OpeningHours[] => {
    const { weekday, opens, closes } = partsOf(one);
    const day = readWeekday(weekday);
    const start = readClock(opens);
    const end = readClock(closes === '24:00' ? '00:00' : closes);
    return day && start && end
      ? [{ weekday: day, opens: start, closes: end }]
      : [];
  });
  return hours.length ? hours.sort(byTime) : undefined;
}

function byTime(one: OpeningHours, other: OpeningHours): number {
  return one.weekday - other.weekday || (one.opens < other.opens ? -1 : 1);
}

/** Every day of the week with its hours, and days without any. */
export function weekOf(
  hours: readonly OpeningHours[],
): { weekday: number; hours: OpeningHours[] }[] {
  return WEEKDAYS.map((weekday) => ({
    weekday,
    hours: hours.filter((one) => one.weekday === weekday),
  }));
}

/** Two times on one day that run into each other. */
export function hasOverlap(hours: readonly OpeningHours[]): boolean {
  return hours.some((one, index) =>
    hours.slice(index + 1).some((other) => openingHoursOverlap(one, other)),
  );
}

/** Sources send whatever they like, so nothing in it is certain. */
function partsOf(value: unknown): Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

function textIn(value: unknown): string | undefined {
  return typeof value === 'string' ? value.trim() || undefined : undefined;
}
