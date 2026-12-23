import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { LedgerAccountSource } from '@marketplace/entities/ledger-account/contract';
import {
  LedgerAccount,
  LedgerAccountDraft,
  canLedgerAccountBecome,
  ledgerAccountTitle,
  selectLedgerAccounts,
  ledgerAccountProblem,
} from '@marketplace/entities/ledger-account/model';

import { makeLedgerAccounts } from './make-ledger-accounts';

/** Accounts in the books that live in memory. What people change stays until the server stops. */
export function createDemoLedgerAccountSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): LedgerAccountSource {
  const demo = connection.market(market);

  const settle = (item: LedgerAccount): LedgerAccount => item;
  const table = demo.table<LedgerAccount>(
    'ledger-account',
    ledgerAccountTitle,
    (start, chance) => makeLedgerAccounts(start, chance).map(settle),
  );

  return demoSource<LedgerAccount, LedgerAccountDraft, LedgerAccount>({
    label: 'account in the books',
    table,
    select: selectLedgerAccounts,
    begin: (draft, id) => ({
      status: 'open',
      balance: demo.money(0),
      entries: 0,
      ...draft,
      id,
    }),
    settle,

    canBecome: canLedgerAccountBecome,
    problem: (after) => ledgerAccountProblem(after),
  });
}
