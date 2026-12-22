import type { Money } from '@marketplace/toolkit/money';
import type { Offer } from '@marketplace/entities/offer/model';

/**
 * Believable offers, the same every time. Say only what the test is about:
 * `offerMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const offerMother = {
  build: (changes: Partial<Offer> = {}): Offer => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Offer> = {}): readonly Offer[] =>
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

function create(n: number): Offer {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      [
        'accepted',
        'open',
        'countered',
        'paid',
        'declined',
        'withdrawn',
        'expired',
      ] as const,
      n,
    ),
    listingId: `demo:${(n % 7) + 1}`,
    listingName: pick(
      ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
      n,
    ),
    buyerId: `demo:${(n % 7) + 1}`,
    buyerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    sellerId: `demo:${(n % 7) + 1}`,
    sellerName: pick(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
    amount: euros(between(15, 800, n)),
    askingPrice: euros(between(20, 900, n)),
    counterAmount: n % 4 === 3 ? undefined : euros(between(18, 850, n)),
    message:
      n % 4 === 3
        ? undefined
        : pick(
            ['I can pick it up tomorrow.', 'Would you take a little less?'],
            n,
          ),
    madeAt: daysFromStart(between(-30, 0, n)),
    expiresAt: daysFromStart(between(1, 5, n)),
  };
}
