import type { BankTransaction } from './bank-transaction';
import {
  BANK_TRANSACTION_METHOD_OPTIONS,
  BANK_TRANSACTION_STATUSES,
} from './bank-transaction-options';
import { moment, money, object, oneOf, text } from './readers';

const read = object<BankTransaction>(
  {
    id: text,
    status: oneOf(BANK_TRANSACTION_STATUSES),
    counterparty: text,
    purpose: text,
    amount: money,
    method: oneOf(BANK_TRANSACTION_METHOD_OPTIONS),
    account: text,
    bookedAt: moment,
  },
  {
    reference: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readBankTransaction(
  value: unknown,
): BankTransaction | undefined {
  return read(value);
}
