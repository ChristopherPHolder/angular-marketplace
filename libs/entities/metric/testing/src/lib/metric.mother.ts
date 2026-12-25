import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';
import type { Metric } from '@marketplace/entities/metric/model';

/** Believable numbers, the same every time. In a list every one is different. */
export const metricMother = motherOf<Metric>((n) => ({
  id: `demo:${n + 1}`,

  name: pick(['visits', 'orders', 'revenue'], n),
  label: numbered(
    ['Visits', 'Orders', 'Revenue', 'Searches', 'New sellers', 'Offers made'],
    n,
  ),
  group: pick(
    ['traffic', 'sales', 'supply', 'service', 'advertising'] as const,
    n,
  ),
  explanation: pick(
    ['Counted once per person and day.', 'Includes cancelled ones.'],
    n,
  ),
  unit: pick(['count', 'money', 'percent', 'seconds'] as const, n),
  value: between(40, 9000, n),
  before: n % 4 === 3 ? undefined : between(40, 9000, n),
  target: n % 4 === 3 ? undefined : between(4000, 10000, n),
  period: pick(['day', 'week', 'month', 'quarter'] as const, n),
  goodWhen: pick(['up', 'down'] as const, n),
  points: Array.from({ length: 12 }, (_, index) => index + n).map((n) => ({
    at: daysFromStart(between(-90, 0, n)),
    value: between(10, 400, n),
  })),
  measuredAt: daysFromStart(between(-2, 0, n)),
}));
