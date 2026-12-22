import { DateRange } from './date-range';

/** One number over a period, day by day. */
export interface MetricReport {
  readonly metric: string;
  readonly range: DateRange;
  readonly value: number;
  /** In the period before. */
  readonly before: number;
  /** One for each day of the range. `null` where nothing was measured. */
  readonly days: readonly (number | null)[];
}
