import {
  LedgerEntryCard,
  LedgerEntryHighlight,
  LedgerEntryInspector,
  LedgerEntryLabel,
  LedgerEntryRow,
  LedgerEntryWays,
} from '@marketplace/entities/ledger-entry/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws entries. */
export const ledgerEntryViews: RecordViews = {
  input: 'ledgerEntry',
  inputs: 'ledgerEntries',
  ways: LedgerEntryWays,
  row: LedgerEntryRow,
  card: LedgerEntryCard,
  label: LedgerEntryLabel,
  inspector: LedgerEntryInspector,
  looks: [LedgerEntryLabel, LedgerEntryHighlight, LedgerEntryCard],
};
