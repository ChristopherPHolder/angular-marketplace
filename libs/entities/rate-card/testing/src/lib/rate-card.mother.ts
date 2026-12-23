import type { Money } from '@marketplace/toolkit/money';
import type { RateCard } from '@marketplace/entities/rate-card/model';

/**
 * Believable rate cards, the same every time. Say only what the test is about:
 * `rateCardMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const rateCardMother = {
  build: (changes: Partial<RateCard> = {}): RateCard => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<RateCard> = {}): readonly RateCard[] =>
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

function create(n: number): RateCard {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'draft', 'retired'] as const, n),
    name: numbered(['Small parcels', 'Pallets at home', 'Next day abroad'], n),
    carrierId: `demo:${(n % 7) + 1}`,
    carrierName: pick(
      ['Harbour Parcel', 'Northwind Freight', 'Cycle Couriers'],
      n,
    ),
    service: pick(['Standard', 'Express', 'Bulky goods'], n),
    zone: pick(['local', 'national', 'abroad'] as const, n),
    base: euros(between(3, 40, n)),
    perKilo: euros(between(0, 3, n)),
    leadDays: between(1, 8, n),
    validFrom: daysFromStart(between(-300, 0, n)),
  };
}
