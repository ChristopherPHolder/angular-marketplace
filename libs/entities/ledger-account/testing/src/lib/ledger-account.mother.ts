import type { Money } from '@marketplace/toolkit/money';
import type { LedgerAccount } from '@marketplace/entities/ledger-account/model';

/**
 * Believable accounts in the books, the same every time. Say only what the test is about:
 * `ledgerAccountMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const ledgerAccountMother = {
  build: (changes: Partial<LedgerAccount> = {}): LedgerAccount => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<LedgerAccount> = {},
  ): readonly LedgerAccount[] =>
    Array.from({ length: count }, (_, n) => ({ ...create(n), ...changes })),
};

const pick = <T>(all: readonly T[], n: number): T => all[n % all.length];

/** Every one gets a name of its own: a second "Comet" is "Comet 2". */
const numbered = (all: readonly string[], n: number) =>
  n < all.length ? all[n] : `${pick(all, n)} ${Math.floor(n / all.length) + 1}`;

/** Spread over the whole range, and the same every time. */
const between = (low: number, high: number, n: number, digits = 0) =>
  Number((low + (high - low) * ((0.37 + n * 0.618) % 1)).toFixed(digits));

const euros = (amount: number): Money => ({ amount, currency: 'EUR' });

function create(n: number): LedgerAccount {
  return {
    id: `demo:${n + 1}`,
    status: pick(['open', 'locked', 'closed'] as const, n),
    code: pick(['1200', '4400'], n),
    name: numbered(['Bank', 'Sales of goods', 'Rent'], n),
    kind: pick(
      ['asset', 'liability', 'equity', 'income', 'expense'] as const,
      n,
    ),
    balance: euros(between(0, 90000, n)),
    entries: between(0, 400, n),
    note:
      n % 4 === 3
        ? undefined
        : pick(['Everything that reaches the main account.'], n),
  };
}
