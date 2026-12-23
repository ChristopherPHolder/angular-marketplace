import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { BankTransactionSource } from '@marketplace/entities/bank-transaction/contract';
import {
  BankTransaction,
  BankTransactionDraft,
  canBankTransactionBecome,
  bankTransactionTitle,
  selectBankTransactions,
  bankTransactionProblem,
} from '@marketplace/entities/bank-transaction/model';

import { makeBankTransactions } from './make-bank-transactions';

/** Bank movements that live in memory. What people change stays until the server stops. */
export function createDemoBankTransactionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): BankTransactionSource {
  const demo = connection.market(market);

  const settle = (item: BankTransaction): BankTransaction => item;
  const table = demo.table<BankTransaction>(
    'bank-transaction',
    bankTransactionTitle,
    (start, chance) => makeBankTransactions(start, chance).map(settle),
  );

  return demoSource<BankTransaction, BankTransactionDraft, BankTransaction>({
    label: 'bank movement',
    table,
    select: selectBankTransactions,
    begin: (draft, id) => ({ status: 'new', ...draft, id }),
    settle,

    canBecome: canBankTransactionBecome,
    problem: (after) => bankTransactionProblem(after),
  });
}
