import {
  DateRange,
  MetricReport,
  daysIn,
} from '@marketplace/core/reporting/util';

const MARCH: DateRange = { from: '2026-03-01', to: '2026-03-07' };

/** Rises by one a day, so its days tell each other apart. */
export function createMetricReport(
  changes: Partial<MetricReport> = {},
): MetricReport {
  const range = changes.range ?? MARCH;
  const days = daysIn(range).map((_, index) => index + 1);
  const value = days.reduce((sum, day) => sum + day, 0);
  return { metric: 'views', range, days, value, before: value, ...changes };
}

/**
 * Answers for whatever range is asked:
 * `api.onGet('reports/views', answerMetric('views', { perDay: 10 }))`.
 */
export function answerMetric(
  metric: string,
  {
    perDay,
    perDayBefore = perDay,
    about,
  }: {
    readonly perDay: number;
    readonly perDayBefore?: number;
    /** The name of the one thing that is asked about. */
    readonly about?: string;
  },
): (request: {
  readonly params: Readonly<Record<string, unknown>>;
}) => MetricReport {
  return ({ params }) => {
    const { from, to } = params as unknown as DateRange;
    const range = { from, to };
    const days = daysIn(range).map(() => perDay);
    return {
      metric,
      range,
      days,
      daysBefore: days.map(() => perDayBefore),
      value: days.length * perDay,
      before: days.length * perDayBefore,
      ...(about ? { about } : {}),
    };
  };
}
