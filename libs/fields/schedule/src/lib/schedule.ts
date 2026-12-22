import { openingHoursOverlap } from '@marketplace/toolkit/dates';

/** Something that takes place every week, such as a course, or when a shop is open. */
export interface ScheduleEntry {
  /** From 1 for Monday to 7 for Sunday. */
  readonly weekday: number;
  /** Such as `17:30`. */
  readonly starts: string;
  readonly ends?: string;
  /** Such as "Beginners". */
  readonly title?: string;
}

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

/** Whether it says when a place is open, and not what takes place there. */
export function showsOpening(settings: unknown): boolean {
  return partsOf(settings)['opening'] === true;
}

/** Opening hours also come as `opens` and `closes`. A day with a break has two entries. */
export function readSchedule(
  value: unknown,
): readonly ScheduleEntry[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const entries = value.flatMap((one): ScheduleEntry[] => {
    const {
      weekday,
      opens,
      closes,
      starts = opens,
      ends = closes,
      title,
    } = partsOf(one);
    const day = readWeekday(weekday);
    const start = readClock(starts);
    if (!day || !start) return [];
    const end = readClock(ends === '24:00' ? '00:00' : ends);
    const name = textIn(title);
    return [
      {
        weekday: day,
        starts: start,
        ...(end ? { ends: end } : {}),
        ...(name ? { title: name } : {}),
      },
    ];
  });
  return entries.length ? entries : undefined;
}

/** In the order in which they take place. */
export function byDay(
  entries: readonly ScheduleEntry[],
): { weekday: number; entries: ScheduleEntry[] }[] {
  return weekOf(entries).filter((day) => day.entries.length);
}

/** Every day of the week, also the ones on which there is nothing. */
export function weekOf(
  entries: readonly ScheduleEntry[],
): { weekday: number; entries: ScheduleEntry[] }[] {
  return WEEKDAYS.map((weekday) => ({
    weekday,
    entries: entries
      .filter((one) => one.weekday === weekday)
      .sort((one, other) => (one.starts < other.starts ? -1 : 1)),
  }));
}

/** Two times on one day that run into each other. */
export function hasOverlap(entries: readonly ScheduleEntry[]): boolean {
  const hours = entries.map(({ weekday, starts, ends = starts }) => ({
    weekday,
    opens: starts,
    closes: ends,
  }));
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
