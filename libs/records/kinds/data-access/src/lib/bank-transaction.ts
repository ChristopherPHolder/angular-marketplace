import {
  BankTransactionLoader,
  BankTransactionRepository,
} from '@marketplace/entities/bank-transaction/data-access';
import {
  BANK_TRANSACTION_METHOD_OPTIONS,
  BANK_TRANSACTION_STATUSES,
  BankTransaction,
  bankTransactionTitle,
} from '@marketplace/entities/bank-transaction/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load bank movements, and what is worth knowing about each. */
export const bankTransactionData = recordData<BankTransaction>({
  loader: BankTransactionLoader,
  repository: BankTransactionRepository,
  label: 'Bank movement',
  failed: 'We couldn’t load the bank movements',
  titleOf: bankTransactionTitle,
  sort: '-bookedAt',
  statuses: BANK_TRANSACTION_STATUSES,
  choices: {
    status: BANK_TRANSACTION_STATUSES,
    method: BANK_TRANSACTION_METHOD_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'amount', label: 'Amount', kind: 'money' },
    { name: 'method', label: 'How', kind: 'choice' },
  ],
});
