/** A day in the calendar, without a time or a place. */
export interface Day {
  readonly year: number;
  readonly month: number;
  readonly day: number;
}

const DAY = 86_400_000;

/** What the calendar and the clock on the wall show somewhere. */
export function wallTime(
  date: Date,
  timeZone: string,
): Day & { readonly hour: number; readonly minute: number } {
  const parts = new Intl.DateTimeFormat('en-u-ca-gregory-nu-latn', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  }).formatToParts(date);
  const of = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);
  return {
    year: of('year'),
    month: of('month'),
    day: of('day'),
    hour: of('hour'),
    minute: of('minute'),
  };
}

/**
 * The moment at which the clock there shows this. An hour that is skipped in
 * spring happens an hour later; one that comes twice in autumn, the first time.
 */
export function momentOf(
  { year, month, day }: Day,
  hour: number,
  minute: number,
  timeZone: string,
): Date {
  const wanted = Date.UTC(year, month - 1, day, hour, minute);
  const offsets = [-DAY, DAY].map((away) =>
    offsetAt(new Date(wanted + away), timeZone),
  );
  const moments = [...new Set(offsets)]
    .map((offset) => new Date(wanted - offset))
    .sort((one, other) => one.getTime() - other.getTime());
  const exact = moments.find(
    (one) => one.getTime() + offsetAt(one, timeZone) === wanted,
  );
  return exact ?? moments[moments.length - 1];
}

/** How far the clock there is ahead of UTC, in milliseconds. */
function offsetAt(date: Date, timeZone: string): number {
  const { year, month, day, hour, minute } = wallTime(date, timeZone);
  const minutes = Math.floor(date.getTime() / 60_000) * 60_000;
  return Date.UTC(year, month - 1, day, hour, minute) - minutes;
}

export function dayFrom(text: string): Day {
  const [year, month, day] = text.split('-').map(Number);
  return { year, month, day };
}

/** Goes over into the next month or year by itself. */
export function addDays({ year, month, day }: Day, days: number): Day {
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  };
}

export function daysBetween(from: Day, to: Day): number {
  return Math.round((numberOf(to) - numberOf(from)) / DAY);
}

/** 1 is Monday, 7 is Sunday. */
export function weekdayOf(day: Day): number {
  return new Date(numberOf(day)).getUTCDay() || 7;
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

const numberOf = ({ year, month, day }: Day) => Date.UTC(year, month - 1, day);
