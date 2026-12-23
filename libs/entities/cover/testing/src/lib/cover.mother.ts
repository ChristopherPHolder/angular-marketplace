import type { Money } from '@marketplace/toolkit/money';
import type { Cover } from '@marketplace/entities/cover/model';

/**
 * Believable covers, the same every time. Say only what the test is about:
 * `coverMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const coverMother = {
  build: (changes: Partial<Cover> = {}): Cover => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Cover> = {}): readonly Cover[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

/** The day `fixedClock()` starts on. */
const START = Date.parse('2026-03-09T12:00:00Z');

const daysFromStart = (days: number) =>
  new Date(START + days * 86_400_000).toISOString();

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

function create(n: number): Cover {
  return {
    id: `demo:${n + 1}`,
    status: pick(['active', 'quoted', 'expired', 'cancelled'] as const, n),
    product: pick(['Parcel cover', 'Breakage cover', 'Theft cover'], n),
    userId: `demo:${(n % 7) + 1}`,
    userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    listingId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    listingName:
      n % 4 === 3
        ? undefined
        : pick(
            ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
            n,
          ),
    premium: euros(between(2, 80, n)),
    insured: euros(between(500, 5000, n)),
    excess: euros(between(0, 100, n)),
    startsAt: daysFromStart(between(-300, 0, n)),
    endsAt: daysFromStart(between(1, 300, n)),
  };
}
