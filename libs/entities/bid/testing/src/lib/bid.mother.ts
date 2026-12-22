import type { Money } from '@marketplace/toolkit/money';
import type { Bid } from '@marketplace/entities/bid/model';

/**
 * Believable bids, the same every time. Say only what the test is about:
 * `bidMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const bidMother = {
  build: (changes: Partial<Bid> = {}): Bid => ({ ...create(0), ...changes }),
  list: (count: number, changes: Partial<Bid> = {}): readonly Bid[] =>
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

function create(n: number): Bid {
  return {
    id: `demo:${n + 1}`,
    status: pick(['leading', 'outbid', 'won', 'lost', 'withdrawn'] as const, n),
    listingId: `demo:${(n % 7) + 1}`,
    listingName: pick(
      ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
      n,
    ),
    bidderId: `demo:${(n % 7) + 1}`,
    bidderName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    amount: euros(between(20, 900, n)),
    maximum: n % 4 === 3 ? undefined : euros(between(900, 1200, n)),
    automatic: n % 3 === 0,
    position: between(1, 9, n),
    placedAt: daysFromStart(between(-6, 0, n)),
    endsAt: daysFromStart(between(1, 6, n)),
  };
}
