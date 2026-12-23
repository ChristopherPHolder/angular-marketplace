import type { Money } from '@marketplace/toolkit/money';
import type { LedgerEntry } from './ledger-entry';
import type { LedgerEntryStatus } from './ledger-entry-options';

/** What to call one, in a list or a page title. */
export function ledgerEntryTitle(ledgerEntry: LedgerEntry): string {
  return ledgerEntry.text;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<LedgerEntryStatus, readonly LedgerEntryStatus[]>> =
  {
    draft: ['posted', 'cancelled'],
    posted: ['cancelled'],
    cancelled: [],
  };

const OPEN: readonly LedgerEntryStatus[] = ['draft'];

export function nextLedgerEntryStatuses({
  status,
}: Pick<LedgerEntry, 'status'>): readonly LedgerEntryStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canLedgerEntryBecome(
  { status }: Pick<LedgerEntry, 'status'>,
  next: LedgerEntryStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isLedgerEntryOpen({
  status,
}: Pick<LedgerEntry, 'status'>): boolean {
  return OPEN.includes(status);
}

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
