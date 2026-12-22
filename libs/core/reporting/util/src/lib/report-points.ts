import { DateRange, countDays, daysIn } from './date-range';
import { MetricReport } from './metric-report';

export type Grain = 'day' | 'week' | 'month';

/** One spot of a chart, or one row of its table. */
export interface ReportPoint {
  readonly from: string;
  readonly to: string;
  readonly value: number | null;
  /** On as many days before. */
  readonly before: number | null;
}

/** Few enough points to tell them apart. */
export function grainFor(range: DateRange): Grain {
  const days = countDays(range);
  if (days <= 62) return 'day';
  return days <= 370 ? 'week' : 'month';
}

/** @param isAverage whether days are averaged instead of added up */
export function pointsOf(
  { range, days, daysBefore = [] }: MetricReport,
  grain: Grain,
  isAverage = false,
): readonly ReportPoint[] {
  const groups = new Map<string, number[]>();
  const dates = daysIn(range);
  dates.forEach((date, index) => {
    const start = startOf(date, grain);
    groups.set(start, [...(groups.get(start) ?? []), index]);
  });
  const together = (values: readonly (number | null | undefined)[]) => {
    const known = values.filter((value) => typeof value === 'number');
    if (!known.length) return null;
    const sum = known.reduce((total, value) => total + value, 0);
    return isAverage ? sum / known.length : sum;
  };
  return [...groups.values()].map((indexes) => ({
    from: dates[indexes[0]],
    to: dates[indexes[indexes.length - 1]],
    value: together(indexes.map((index) => days[index])),
    before: together(indexes.map((index) => daysBefore[index])),
  }));
}

/** The day its week or month begins. Weeks begin on Monday. */
function startOf(date: string, grain: Grain): string {
  if (grain === 'day') return date;
  if (grain === 'month') return date.slice(0, 7);
  const day = new Date(date);
  day.setUTCDate(day.getUTCDate() - ((day.getUTCDay() + 6) % 7));
  return day.toISOString().slice(0, 10);
}
