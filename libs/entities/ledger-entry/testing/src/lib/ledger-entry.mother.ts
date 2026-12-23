import type { Money } from '@marketplace/toolkit/money';
import type { LedgerEntry } from '@marketplace/entities/ledger-entry/model';

/**
 * Believable entries, the same every time. Say only what the test is about:
 * `ledgerEntryMother.build({ id: 'demo:7' })`. In a list every one is different.
 */
export const ledgerEntryMother = {
  build: (changes: Partial<LedgerEntry> = {}): LedgerEntry => ({
    ...create(0),
    ...changes,
  }),
  list: (
    count: number,
    changes: Partial<LedgerEntry> = {},
  ): readonly LedgerEntry[] =>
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

function create(n: number): LedgerEntry {
  return {
    id: `demo:${n + 1}`,
    status: pick(['posted', 'draft', 'cancelled'] as const, n),
    text: numbered(['Office rent', 'Sales of the week', 'Parcel service'], n),
    accountId: `demo:${(n % 7) + 1}`,
    accountName: pick(['Bank', 'Sales of goods', 'Rent'], n),
    amount: euros(between(10, 9000, n)),
    side: pick(['debit', 'credit'] as const, n),
    taxRate: n % 4 === 3 ? undefined : between(0, 21, n),
    receipt: n % 4 === 3 ? undefined : pick(['R-2041'], n),
    bookedOn: daysFromStart(between(-90, 0, n)),
  };
}
