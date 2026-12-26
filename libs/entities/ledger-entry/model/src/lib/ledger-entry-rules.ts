import type { Money } from '@marketplace/toolkit/money';
import type { LedgerEntry } from './ledger-entry';

/** What goes in on the debit side counts up, the other side down. */
export function signedAmount({
  amount,
  side,
}: Pick<LedgerEntry, 'amount' | 'side'>): Money {
  return side === 'debit' ? amount : { ...amount, amount: -amount.amount };
}

export function ledgerEntryProblem({
  amount,
  status,
  receipt,
}: LedgerEntry): string | undefined {
  if (amount.amount <= 0) return 'The amount has to be more than nothing';
  if (status === 'posted' && !receipt) return 'Say which receipt it is';
  return undefined;
}
