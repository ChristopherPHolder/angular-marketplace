import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { LedgerEntrySource } from '@marketplace/entities/ledger-entry/contract';
import {
  LedgerEntry,
  LedgerEntryDraft,
  canLedgerEntryBecome,
  ledgerEntryTitle,
  selectLedgerEntries,
  ledgerEntryProblem,
} from '@marketplace/entities/ledger-entry/model';

import { LedgerEntryRecord, makeLedgerEntries } from './make-ledger-entries';

/** Entries that live in memory. What people change stays until the server stops. */
export function createDemoLedgerEntrySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): LedgerEntrySource {
  const demo = connection.market(market);

  const settle = (item: LedgerEntryRecord): LedgerEntry => ({
    ...item,
    accountName: demo.nameOf('ledger-account', item.accountId),
  });
  const table = demo.table<LedgerEntry>(
    'ledger-entry',
    ledgerEntryTitle,
    (start, chance) => makeLedgerEntries(start, chance).map(settle),
  );

  return demoSource<LedgerEntry, LedgerEntryDraft, LedgerEntryRecord>({
    label: 'entry',
    table,
    select: selectLedgerEntries,
    begin: (draft, id) => ({ status: 'draft', ...draft, id }),
    settle,

    canBecome: canLedgerEntryBecome,
    problem: (after) => ledgerEntryProblem(after),
  });
}
