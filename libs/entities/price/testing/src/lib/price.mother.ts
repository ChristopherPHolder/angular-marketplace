import type { Money } from '@marketplace/toolkit/money';
import type { Price } from '@marketplace/entities/price/model';

/**
 * Believable prices, the same every time. Say only what the test is about:
 * `priceMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const priceMother = {
  build: (changes: Partial<Price> = {}): Price => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Price> = {}): readonly Price[] =>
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

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

function create(n: number): Price {
  return {
    id: `demo:${n + 1}`,

    amount: euros(between(5, 900, n)),
    before: n % 4 === 3 ? undefined : euros(between(900, 1200, n)),
    per: pick(
      ['once', 'hour', 'night', 'week', 'month', 'year', 'kilogram'] as const,
      n,
    ),
    note: numbered(['Price', 'Monthly rent', 'Starting price'], n),
    taxRate: n % 4 === 3 ? undefined : between(5, 25, n),
    taxIncluded: n % 3 === 0,
    negotiable: n % 3 === 0,
    validUntil: n % 4 === 3 ? undefined : daysFromStart(between(1, 20, n)),
  };
}
