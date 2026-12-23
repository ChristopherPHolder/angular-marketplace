import type { Money } from '@marketplace/toolkit/money';
import type { PriceList } from '@marketplace/entities/price-list/model';

/**
 * Believable price lists, the same every time. Say only what the test is about:
 * `priceListMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const priceListMother = {
  build: (changes: Partial<PriceList> = {}): PriceList => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<PriceList> = {},
  ): readonly PriceList[] =>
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

function create(n: number): PriceList {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'draft', 'expired'] as const, n),
    name: numbered(
      ['Wholesale spring', 'Schools and clubs', 'Dealers abroad'],
      n,
    ),
    companyId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    companyName:
      n % 4 === 3
        ? undefined
        : pick(
            ['Brookhaven Clinics', 'Calder Schools', 'Anchor & Drift Hotels'],
            n,
          ),
    discount: between(0, 40, n),
    validFrom: daysFromStart(between(-200, 0, n)),
    validUntil: n % 4 === 3 ? undefined : daysFromStart(between(1, 200, n)),
    entries: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
      product: pick(['Desk lamp', 'City bicycle', 'Office chair'], n),
      price: euros(between(5, 600, n)),
      from: between(1, 50, n),
    })),
  };
}
