/** Whole days, both included, such as `2026-03-01` to `2026-03-31`. */
export interface DateRange {
  readonly from: string;
  readonly to: string;
}

export const RANGE_PRESETS = [
  'last-7-days',
  'last-30-days',
  'last-90-days',
  'this-month',
  'last-month',
  'this-year',
] as const;
/** For forecasts, which begin tomorrow. */
export const PRESETS_AHEAD = ['next-2-weeks', 'next-6-weeks'] as const;
export type RangePreset =
  | (typeof RANGE_PRESETS)[number]
  | (typeof PRESETS_AHEAD)[number];

/** @param today such as `2026-03-09`, so everyone agrees on which day it is */
export function rangeOf(preset: RangePreset, today: string): DateRange {
  const [year, month] = today.split('-').map(Number);
  switch (preset) {
    case 'last-7-days':
      return { from: addDays(today, -6), to: today };
    case 'last-30-days':
      return { from: addDays(today, -29), to: today };
    case 'last-90-days':
      return { from: addDays(today, -89), to: today };
    case 'this-month':
      return { from: day(year, month, 1), to: today };
    case 'last-month':
      return { from: day(year, month - 1, 1), to: day(year, month, 0) };
    case 'this-year':
      return { from: day(year, 1, 1), to: today };
    case 'next-2-weeks':
      return { from: addDays(today, 1), to: addDays(today, 14) };
    case 'next-6-weeks':
      return { from: addDays(today, 1), to: addDays(today, 42) };
  }
}

/** The preset a range is, if any. */
export function presetOf(
  { from, to }: DateRange,
  today: string,
): RangePreset | undefined {
  return [...RANGE_PRESETS, ...PRESETS_AHEAD].find((preset) => {
    const range = rangeOf(preset, today);
    return range.from === from && range.to === to;
  });
}

/** Just as many days right before, to compare with. */
export function previousRange(range: DateRange): DateRange {
  const to = addDays(range.from, -1);
  return { from: addDays(to, 1 - countDays(range)), to };
}

/** What numbers are compared with: other days, or other shops on the same days. */
export type ComparedWith = 'before' | 'last-year' | 'similar';

export function comparedRange(range: DateRange, by: ComparedWith): DateRange {
  if (by === 'similar') return range;
  if (by === 'before') return previousRange(range);
  // 52 weeks, so a Saturday is compared with a Saturday.
  return { from: addDays(range.from, -364), to: addDays(range.to, -364) };
}

export function countDays({ from, to }: DateRange): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / DAY) + 1;
}

export function daysIn(range: DateRange): string[] {
  return Array.from({ length: Math.max(0, countDays(range)) }, (_, index) =>
    addDays(range.from, index),
  );
}

export function addDays(date: string, days: number): string {
  return toDay(new Date(Date.parse(date) + days * DAY));
}

/** The date in UTC, so the server and the browser say the same. */
export function toDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

const DAY = 24 * 60 * 60 * 1000;

/** Month 0 is last December, and day 0 the last of the month before. */
function day(year: number, month: number, date: number): string {
  return toDay(new Date(Date.UTC(year, month - 1, date)));
}
