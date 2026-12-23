import type { Money } from '@marketplace/toolkit/money';
import type { Bidder } from '@marketplace/entities/bidder/model';

/**
 * Believable bidders, the same every time. Say only what the test is about:
 * `bidderMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const bidderMother = {
  build: (changes: Partial<Bidder> = {}): Bidder => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Bidder> = {}): readonly Bidder[] =>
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

function create(n: number): Bidder {
  return {
    id: `demo:${n + 1}`,
    status: pick(['approved', 'registered', 'refused', 'blocked'] as const, n),
    paddle: numbered(['A-104', 'A-217'], n),
    userId: `demo:${(n % 7) + 1}`,
    userName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    saleId: `demo:${(n % 7) + 1}`,
    saleName: pick(['Spring sale of furniture', 'Old maps and prints'], n),
    way: pick(['online', 'room', 'phone', 'written'] as const, n),
    limit: n % 4 === 3 ? undefined : euros(between(200, 9000, n)),
    depositPaid: n % 3 === 0,
    bids: between(0, 40, n),
    won: between(0, 8, n),
    registeredAt: daysFromStart(between(-40, 0, n)),
  };
}
