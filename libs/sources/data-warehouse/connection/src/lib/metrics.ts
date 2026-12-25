import type { Book } from '@marketplace/sources/made-up/stand-in';

import { optional } from '@marketplace/sources/made-up/stand-in';

export interface MetricRowPoint {
  readonly bucket: string;
  readonly value: number;
}

/** A number, and how it got there. */
export interface MetricRow {
  readonly id: string;
  readonly metric: string;
  readonly metric_label: string;
  readonly subject: string;
  readonly definition: string;
  readonly unit_type: string;
  readonly current_value: number;
  readonly previous_value: number | null;
  readonly target_value: number | null;
  readonly grain: string;
  readonly good_direction: string;
  readonly series: readonly MetricRowPoint[];
  readonly computed_at: string;
}

const METRICS = [
  ['visits', 'Visits', 'traffic', 'count', 900, 9_000, 'up'],
  ['searches', 'Searches', 'traffic', 'count', 700, 7_000, 'up'],
  ['saved', 'Listings saved', 'traffic', 'count', 60, 900, 'up'],
  ['orders', 'Orders', 'sales', 'count', 20, 400, 'up'],
  ['revenue', 'Revenue', 'sales', 'money', 4_000, 90_000, 'up'],
  ['conversion', 'Visits that end in an order', 'sales', 'percent', 1, 6, 'up'],
  ['offers', 'Offers made', 'sales', 'count', 10, 160, 'up'],
  ['new-listings', 'New listings', 'supply', 'count', 30, 600, 'up'],
  ['active-sellers', 'Active sellers', 'supply', 'count', 40, 60, 'up'],
  [
    'first-answer',
    'Time to the first answer',
    'service',
    'seconds',
    900,
    9_000,
    'down',
  ],
  ['open-cases', 'Open cases', 'service', 'count', 3, 60, 'down'],
  ['returns', 'Orders sent back', 'service', 'percent', 1, 9, 'down'],
  ['ad-clicks', 'Clicks on ads', 'advertising', 'count', 40, 2_000, 'up'],
  ['ad-spend', 'Spent on ads', 'advertising', 'money', 200, 6_000, 'up'],
] as const;
const PERIODS = ['day', 'week', 'month', 'quarter'] as const;
const DAYS = { day: 1, week: 7, month: 30, quarter: 91 };
/** What is there on the first day. */
export function firstMetrics({ chance, at }: Book): readonly MetricRow[] {
  return METRICS.flatMap((metric) =>
    PERIODS.map((period) => ({ metric, period })),
  ).map(({ metric, period }, index) => {
    const [name, label, group, unit, low, high, goodWhen] = metric;
    let value = chance.between(low, high);
    const points = Array.from({ length: 12 }, (_, step) => {
      value = Math.max(
        0,
        Math.round(value * (0.9 + chance.next() * 0.22) * 10) / 10,
      );
      return { at: at((step - 11) * DAYS[period]), value };
    });

    return {
      id: `m${index + 1}`,
      metric: `${name}-per-${period}`,
      metric_label: label,
      subject: group,
      definition: `${label}, counted once per ${period}. Cancelled ones don’t count.`,
      unit_type: unit,
      current_value: points[11].value,
      previous_value: points[10].value,
      target_value: optional(
        chance.happens(0.5) ? Math.round(high * 1.1) : undefined,
        (it) => it,
      ),
      grain: period,
      good_direction: goodWhen,
      series: points.map((one) => ({ bucket: one.at, value: one.value })),
      computed_at: at(0),
    };
  });
}
