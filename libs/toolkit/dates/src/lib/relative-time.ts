export type RelativeTimeUnit =
  | 'second'
  | 'minute'
  | 'hour'
  | 'day'
  | 'week'
  | 'month'
  | 'year';

export interface RelativeTime {
  /** Negative in the past. */
  readonly value: number;
  readonly unit: RelativeTimeUnit;
}

/** Each unit in seconds, from large to small. Months and years are averages. */
const UNITS: readonly (readonly [RelativeTimeUnit, number])[] = [
  ['year', 31_557_600],
  ['month', 2_629_800],
  ['week', 604_800],
  ['day', 86_400],
  ['hour', 3600],
  ['minute', 60],
  ['second', 1],
];

/**
 * How far a moment is from now, in the largest unit that fits. Give the result
 * to `Intl.RelativeTimeFormat`, or to a text of your own.
 */
export function relativeTime(moment: Date, now: Date): RelativeTime {
  const seconds = (moment.getTime() - now.getTime()) / 1000;
  const [unit, size] =
    UNITS.find(([, size]) => Math.abs(seconds) >= size) ??
    UNITS[UNITS.length - 1];
  // Never rounds up: an offer that ends in 59 minutes has less than an hour.
  // Adding 0 turns -0 into 0.
  return { value: Math.trunc(seconds / size) + 0, unit };
}
