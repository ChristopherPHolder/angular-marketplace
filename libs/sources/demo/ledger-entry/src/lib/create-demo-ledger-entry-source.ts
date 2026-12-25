import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  LEDGER_ENTRY_KIND,
  LedgerEntry,
  LedgerEntryDraft,
  ledgerEntryProblem,
} from '@marketplace/entities/ledger-entry/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { LedgerEntryRecord, makeLedgerEntries } from './make-ledger-entries';

/** Entries that live in memory. What people change stays until the server stops. */
export function createDemoLedgerEntrySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<LedgerEntry, LedgerEntryDraft> {
  const demo = connection.market(market);

  const settle = (item: LedgerEntryRecord): LedgerEntry => ({
    ...item,
    accountName: demo.nameOf('ledger-account', item.accountId),
  });
  const table = demo.tableOf(LEDGER_ENTRY_KIND, makeLedgerEntries, settle);

  return demoSource<LedgerEntry, LedgerEntryDraft, LedgerEntryRecord>({
    kind: LEDGER_ENTRY_KIND,
    table,
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,
    problem: (after) => ledgerEntryProblem(after),
  });
}
