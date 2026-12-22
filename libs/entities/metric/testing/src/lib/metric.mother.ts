import type { Metric } from '@marketplace/entities/metric/model';

/**
 * Believable numbers, the same every time. Say only what the test is about:
 * `metricMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const metricMother = {
  build: (changes: Partial<Metric> = {}): Metric => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Metric> = {}): readonly Metric[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

function create(n: number): Metric {
  return {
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
  };
}
