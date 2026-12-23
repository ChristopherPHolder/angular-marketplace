import type { Money } from '@marketplace/toolkit/money';
import type {
  LedgerEntrySide,
  LedgerEntryStatus,
} from './ledger-entry-options';

/** One entry, whichever source it comes from. */
export interface LedgerEntry {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: LedgerEntryStatus;
  readonly text: string;
  readonly accountId: string;
  readonly accountName: string;
  readonly amount: Money;
  readonly side: LedgerEntrySide;
  /** From 0 to 100. */
  readonly taxRate?: number;
  readonly receipt?: string;
  readonly bookedOn: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type LedgerEntryDraft = Omit<
  LedgerEntry,
  'id' | 'accountName' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: LedgerEntryStatus;
};
