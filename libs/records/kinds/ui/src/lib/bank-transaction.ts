import {
  BankTransactionCard,
  BankTransactionHighlight,
  BankTransactionInspector,
  BankTransactionLabel,
  BankTransactionRow,
  BankTransactionTile,
  BankTransactionWays,
} from '@marketplace/entities/bank-transaction/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws bank movements. */
export const bankTransactionViews: RecordViews = {
  input: 'bankTransaction',
  inputs: 'bankTransactions',
  ways: BankTransactionWays,
  row: BankTransactionRow,
  card: BankTransactionCard,
  label: BankTransactionLabel,
  inspector: BankTransactionInspector,
  looks: [
    BankTransactionLabel,
    BankTransactionHighlight,
    BankTransactionCard,
    BankTransactionTile,
  ],
};
