/**
 * A calendar day such as `2026-03-09`. It has no time and no timezone, so it
 * can't move to the day before when somebody looks at it from elsewhere.
 * Days sort and compare as text: `day < '2026-04-01'`.
 */
export type Day = string;

/** Includes both days. */
export interface DayRange {
  readonly from: Day;
  readonly to: Day;
}

const MILLISECONDS_PER_DAY = 86_400_000;

/** The 31st of February has the right shape, but isn't a day. */
export function isDay(text: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && toDay(date) === text;
}

/** Which day it is somewhere, such as in `Europe/Vienna`. */
export function dayAt(moment: Date, timeZone: string): Day {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(moment);
  const part = (type: string) =>
    parts.find((candidate) => candidate.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export function addDays(day: Day, amount: number): Day {
  return toDay(new Date(parse(day) + amount * MILLISECONDS_PER_DAY));
}

/** A month after January 31st is the last day of February. */
export function addMonths(day: Day, amount: number): Day {
  const date = new Date(parse(day));
  const dayOfMonth = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + amount);
  const lastOfMonth = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0),
  ).getUTCDate();
  date.setUTCDate(Math.min(dayOfMonth, lastOfMonth));
  return toDay(date);
}

/** Also the number of nights of a stay. Negative when `to` is earlier. */
export function daysBetween(from: Day, to: Day): number {
  return (parse(to) - parse(from)) / MILLISECONDS_PER_DAY;
}

export function daysIn({ from, to }: DayRange): Day[] {
  const length = Math.max(0, daysBetween(from, to) + 1);
  return Array.from({ length }, (_, index) => addDays(from, index));
}

export function rangesOverlap(one: DayRange, other: DayRange): boolean {
  return one.from <= other.to && other.from <= one.to;
}

/** From 1 for Monday to 7 for Sunday, as in ISO 8601. */
export function weekdayOf(day: Day): number {
  return new Date(parse(day)).getUTCDay() || 7;
}

function parse(day: Day): number {
  if (!isDay(day)) throw new Error(`"${day}" isn't a day like 2026-03-09`);
  return Date.parse(`${day}T00:00:00Z`);
}

/** The day it is in UTC, wherever somebody is. */
export function toDay(date: Date): Day {
  return date.toISOString().slice(0, 10);
}
