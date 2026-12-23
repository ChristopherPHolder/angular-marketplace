import type { Money } from '@marketplace/toolkit/money';
import type { Consignment } from '@marketplace/entities/consignment/model';

/**
 * Believable consignments, the same every time. Say only what the test is about:
 * `consignmentMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const consignmentMother = {
  build: (changes: Partial<Consignment> = {}): Consignment => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<Consignment> = {},
  ): readonly Consignment[] =>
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

function create(n: number): Consignment {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      [
        'accepted',
        'offered',
        'listed',
        'sold',
        'declined',
        'returned',
      ] as const,
      n,
    ),
    title: numbered(['A clock from a railway station', 'Six oak chairs'], n),
    description: pick(['It runs. One glass has a small chip.'], n),
    consignorId: `demo:${(n % 7) + 1}`,
    consignorName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    estimate: euros(between(50, 4000, n)),
    reserve: n % 4 === 3 ? undefined : euros(between(20, 3000, n)),
    commission: between(5, 30, n),
    pieces: between(1, 12, n),
    receivedAt: daysFromStart(between(-60, 0, n)),
  };
}
