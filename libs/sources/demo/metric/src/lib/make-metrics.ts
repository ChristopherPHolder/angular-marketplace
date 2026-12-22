import type { DemoMarket } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Metric } from '@marketplace/entities/metric/model';

const KNOWN = [
  ['visits', 'Visits', 'traffic', 'count', 900, 9_000, 'up'],
  ['searches', 'Searches', 'traffic', 'count', 700, 7_000, 'up'],
  ['orders', 'Orders', 'sales', 'count', 20, 400, 'up'],
  ['revenue', 'Revenue', 'sales', 'money', 4_000, 90_000, 'up'],
  ['conversion', 'Visits that end in an order', 'sales', 'percent', 1, 6, 'up'],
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
  ['saved', 'Listings saved', 'traffic', 'count', 60, 900, 'up'],
  ['offers', 'Offers made', 'sales', 'count', 10, 160, 'up'],
  ['load-time', 'Time until a page shows', 'service', 'seconds', 1, 4, 'down'],
] as const;
const PERIODS = ['day', 'week', 'month', 'quarter'] as const;
const DAYS = { day: 1, week: 7, month: 30, quarter: 91 };

/** Numbers on the first day, the same ones every time the server starts. */
export function makeMetrics(
  demo: DemoMarket,
  chance: Chance,
): readonly Metric[] {
  return count(60, (number) => {
    const [name, label, group, unit, low, high, goodWhen] =
      KNOWN[(number - 1) % KNOWN.length];
    const period =
      PERIODS[Math.floor((number - 1) / KNOWN.length) % PERIODS.length];
    let value = chance.between(low, high);
    const points = count(12, (step) => {
      value = Math.max(
        0,
        Math.round(value * (0.9 + chance.next() * 0.22) * 10) / 10,
      );
      return { at: demo.at((step - 12) * DAYS[period]), value };
    });
    return {
      id: `demo:${number}`,
      name: `${name}-per-${period}`,
      label,
      group,
      unit,
      goodWhen,
      period,
      points,
      explanation: `${label}, counted once per ${period}. Cancelled ones don’t count.`,
      value: points[11].value,
      before: points[10].value,
      target: chance.happens(0.5) ? Math.round(high * 1.1) : undefined,
      measuredAt: demo.at(-chance.next()),
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
