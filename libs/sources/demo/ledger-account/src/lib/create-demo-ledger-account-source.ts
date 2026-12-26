import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  LEDGER_ACCOUNT_KIND,
  LedgerAccount,
  LedgerAccountDraft,
  ledgerAccountProblem,
} from '@marketplace/entities/ledger-account/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeLedgerAccounts } from './make-ledger-accounts';

/** Accounts in the books that live in memory. What people change stays until the server stops. */
export function createDemoLedgerAccountSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<LedgerAccount, LedgerAccountDraft> {
  const demo = connection.market(market);

  const settle = (item: LedgerAccount): LedgerAccount => item;
  const table = demo.tableOf(LEDGER_ACCOUNT_KIND, makeLedgerAccounts, settle);

  return demoSource<LedgerAccount, LedgerAccountDraft, LedgerAccount>({
    kind: LEDGER_ACCOUNT_KIND,
    table,
    begin: (draft, id) => ({
      status: 'open',
      balance: demo.money(0),
      entries: 0,
      ...draft,
      id,
    }),
    settle,
    problem: (after) => ledgerAccountProblem(after),
  });
}
