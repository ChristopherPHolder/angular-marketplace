import { KindViews } from '@marketplace/core/kinds/util';
import {
  BankTransaction,
  BANK_TRANSACTION_KIND,
} from '@marketplace/entities/bank-transaction/model';
import { BankTransactionHighlight } from './bank-transaction-highlight/bank-transaction-highlight';

/** What only bank movements have, for the views and pages that all kinds share. */
export const BANK_TRANSACTION_VIEWS: KindViews<BankTransaction> = {
  kind: BANK_TRANSACTION_KIND,
  highlight: BankTransactionHighlight,
};
