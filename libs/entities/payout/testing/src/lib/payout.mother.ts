import type { Money } from '@marketplace/toolkit/money';
import type { Payout } from '@marketplace/entities/payout/model';

/**
 * Believable payouts, the same every time. Say only what the test is about:
 * `payoutMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const payoutMother = {
  build: (changes: Partial<Payout> = {}): Payout => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Payout> = {}): readonly Payout[] =>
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

function create(n: number): Payout {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      ['paid', 'scheduled', 'held', 'sent', 'failed', 'cancelled'] as const,
      n,
    ),
    reference: numbered(['U-2201', 'U-2260'], n),
    sellerId: `demo:${(n % 7) + 1}`,
    sellerName: pick(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
    gross: euros(between(100, 5000, n)),
    fees: euros(between(4, 300, n)),
    amount: euros(between(90, 4700, n)),
    orders: between(1, 90, n),
    accountText: pick(['Account ending in 204', 'Account ending in 771'], n),
    speed: pick(['standard', 'instant'] as const, n),
    from: daysFromStart(between(-60, -31, n)),
    to: daysFromStart(between(-30, -8, n)),
    createdAt: daysFromStart(between(-7, -3, n)),
    arrivesAt: n % 4 === 3 ? undefined : daysFromStart(between(1, 4, n)),
  };
}
