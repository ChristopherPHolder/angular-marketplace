import type { Money } from '@marketplace/toolkit/money';
import type {
  BankTransactionMethod,
  BankTransactionStatus,
} from './bank-transaction-options';

/** One bank movement, whichever source it comes from. */
export interface BankTransaction {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: BankTransactionStatus;
  readonly counterparty: string;
  readonly purpose: string;
  readonly amount: Money;
  readonly method: BankTransactionMethod;
  readonly reference?: string;
  readonly account: string;
  readonly bookedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type BankTransactionDraft = Omit<BankTransaction, 'id' | 'status'> & {
  /** Without it, a new one starts as `new`. */
  readonly status?: BankTransactionStatus;
};
