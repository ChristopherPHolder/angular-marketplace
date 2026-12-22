import { Day, DayRange, addDays, weekdayOf } from '@marketplace/toolkit/dates';

const OPENS = 8;
const CLOSES = 18;
const SUNDAY = 7;
const FURTHEST = 28;
/** An inspector starts every half hour. */
const STEP = 30;

/** Days somebody can choose. The seller has to know a day before. */
export function visitDays(today: Day): DayRange {
  const next = addDays(today, 1);
  return {
    from: weekdayOf(next) === SUNDAY ? addDays(next, 1) : next,
    to: addDays(today, FURTHEST),
  };
}

export interface Visit {
  readonly startsAt: string;
  readonly endsAt: string;
}

/**
 * When an inspector could start on that day, such as `09:30`: early enough to be
 * done in the evening, and not while they are somewhere else. Nobody works on
 * Sundays.
 */
export function visitTimes(
  day: Day,
  minutes: number,
  taken: readonly Visit[] = [],
): readonly string[] {
  if (weekdayOf(day) === SUNDAY) return [];
  const last = CLOSES * 60 - minutes;
  const count = Math.max(0, Math.floor((last - OPENS * 60) / STEP) + 1);
  return Array.from({ length: count }, (_, index) =>
    timeOf(OPENS * 60 + index * STEP),
  ).filter((time) => {
    const start = Date.parse(`${day}T${time}:00Z`);
    const end = start + minutes * 60_000;
    return !taken.some(
      ({ startsAt, endsAt }) =>
        start < Date.parse(endsAt) && end > Date.parse(startsAt),
    );
  });
}

function timeOf(minutes: number): string {
  const two = (value: number) => String(value).padStart(2, '0');
  return `${two(Math.floor(minutes / 60))}:${two(minutes % 60)}`;
}
