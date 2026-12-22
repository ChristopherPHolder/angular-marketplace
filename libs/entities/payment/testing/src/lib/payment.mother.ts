import type { Money } from '@marketplace/toolkit/money';
import type { Payment } from '@marketplace/entities/payment/model';

/**
 * Believable payments, the same every time. Say only what the test is about:
 * `paymentMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const paymentMother = {
  build: (changes: Partial<Payment> = {}): Payment => ({
    ...create(0),
    ...changes,
  }),
  list: (count: number, changes: Partial<Payment> = {}): readonly Payment[] =>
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

function create(n: number): Payment {
  return {
    id: `demo:${n + 1}`,
    status: pick(
      [
        'paid',
        'pending',
        'authorized',
        'partly-refunded',
        'refunded',
        'disputed',
        'failed',
        'cancelled',
      ] as const,
      n,
    ),
    reference: numbered(['P-88120', 'P-88431'], n),
    orderId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
    orderName:
      n % 4 === 3 ? undefined : pick(['A-10234', 'A-10587', 'A-11002'], n),
    payerId: `demo:${(n % 7) + 1}`,
    payerName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
    purpose: pick(
      ['order', 'deposit', 'subscription', 'gift-card', 'auction'] as const,
      n,
    ),
    amount: euros(between(10, 900, n)),
    refunded: n % 4 === 3 ? undefined : euros(between(5, 50, n)),
    method: pick(
      ['card', 'bank-transfer', 'wallet', 'gift-card', 'installments'] as const,
      n,
    ),
    methodText: pick(['Card ending in 4242', 'Account ending in 881'], n),
    risk: between(0, 95, n),
    createdAt: daysFromStart(between(-300, 0, n)),
    settledAt: n % 4 === 3 ? undefined : daysFromStart(between(-200, 0, n)),
  };
}
