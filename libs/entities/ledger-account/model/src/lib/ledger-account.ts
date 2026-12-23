import type { Money } from '@marketplace/toolkit/money';
import type {
  LedgerAccountKind,
  LedgerAccountStatus,
} from './ledger-account-options';

/** One account in the books, whichever source it comes from. */
export interface LedgerAccount {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: LedgerAccountStatus;
  readonly code: string;
  readonly name: string;
  readonly kind: LedgerAccountKind;
  readonly balance: Money;
  readonly entries: number;
  readonly note?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type LedgerAccountDraft = Omit<
  LedgerAccount,
  'id' | 'balance' | 'entries' | 'status'
> & {
  /** Without it, a new one starts as `open`. */
  readonly status?: LedgerAccountStatus;
};
