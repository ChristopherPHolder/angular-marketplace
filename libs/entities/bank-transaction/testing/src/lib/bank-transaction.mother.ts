import type { Money } from '@marketplace/toolkit/money';
import type { BankTransaction } from '@marketplace/entities/bank-transaction/model';

/**
 * Believable bank movements, the same every time. Say only what the test is about:
 * `bankTransactionMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const bankTransactionMother = {
  build: (changes: Partial<BankTransaction> = {}): BankTransaction => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<BankTransaction> = {},
  ): readonly BankTransaction[] =>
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

function create(n: number): BankTransaction {
  return {
    id: `demo:${n + 1}`,
    status: pick(['matched', 'new', 'ignored'] as const, n),
    counterparty: numbered(
      ['Harbour Supply', 'Lantern Studio', 'City Works'],
      n,
    ),
    purpose: pick(['Invoice 2041', 'Payout of the week'], n),
    amount: euros(between(-4000, 9000, n)),
    method: pick(['transfer', 'direct-debit', 'card', 'fee'] as const, n),
    reference: n % 4 === 3 ? undefined : pick(['INV-2041'], n),
    account: pick(['Main account', 'Payouts'], n),
    bookedAt: daysFromStart(between(-60, 0, n)),
  };
}
