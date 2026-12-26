import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  BANK_TRANSACTION_KIND,
  BankTransaction,
  BankTransactionDraft,
  bankTransactionProblem,
} from '@marketplace/entities/bank-transaction/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeBankTransactions } from './make-bank-transactions';

/** Bank movements that live in memory. What people change stays until the server stops. */
export function createDemoBankTransactionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<BankTransaction, BankTransactionDraft> {
  const demo = connection.market(market);

  const settle = (item: BankTransaction): BankTransaction => item;
  const table = demo.tableOf(
    BANK_TRANSACTION_KIND,
    makeBankTransactions,
    settle,
  );

  return demoSource<BankTransaction, BankTransactionDraft, BankTransaction>({
    kind: BANK_TRANSACTION_KIND,
    table,
    begin: (draft, id) => ({ status: 'new', ...draft, id }),
    settle,
    problem: (after) => bankTransactionProblem(after),
  });
}
