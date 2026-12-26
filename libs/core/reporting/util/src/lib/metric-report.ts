import { DateRange } from './date-range';

/** One number over a period, day by day. */
export interface MetricReport {
  readonly metric: string;
  readonly range: DateRange;
  readonly value: number;
  /** In the period it is compared with. */
  readonly before: number;
  /** One for each day of the range. `null` where nothing was measured. */
  readonly days: readonly (number | null)[];
  /** The days it is compared with, one for each day of the range. */
  readonly daysBefore?: readonly (number | null)[];
  /** Nobody counts this here, so the numbers say nothing. */
  readonly isUnknown?: true;
  /** The name of the one thing it is about, such as a listing. */
  readonly about?: string;
}
