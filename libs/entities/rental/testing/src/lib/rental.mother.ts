import type { Money } from '@marketplace/toolkit/money';
import type { Rental } from '@marketplace/entities/rental/model';

/**
 * Believable rentals, the same every time. Say only what the test is about:
 * `rentalMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const rentalMother = {
  build: (changes: Partial<Rental> = {}): Rental => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Rental> = {}): readonly Rental[] =>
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

function create(n: number): Rental {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['returned', 'reserved', 'out', 'late', 'cancelled'] as const,
      n,
    ),
    assetId: `demo:${(n % 7) + 1}`,
    assetName: pick(['Hammer drill', 'Projector', 'Party tent'], n),
    userId: `demo:${(n % 7) + 1}`,
    userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    from: daysFromStart(between(-30, 20, n)),
    until: daysFromStart(between(21, 30, n)),
    price: euros(between(10, 300, n)),
    deposit: euros(between(60, 300, n)),
    returnedAt: n % 4 === 3 ? undefined : daysFromStart(between(-20, 0, n)),
    damage:
      n % 4 === 3
        ? undefined
        : pick(['A scratch on the lid.', 'One pole is bent.'], n),
  };
}
