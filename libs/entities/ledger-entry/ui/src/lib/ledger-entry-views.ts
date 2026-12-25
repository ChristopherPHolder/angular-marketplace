import { KindViews } from '@marketplace/core/kinds/util';
import {
  LedgerEntry,
  LEDGER_ENTRY_KIND,
} from '@marketplace/entities/ledger-entry/model';
import { LedgerEntryHighlight } from './ledger-entry-highlight/ledger-entry-highlight';

/** What only entries have, for the views and pages that all kinds share. */
export const LEDGER_ENTRY_VIEWS: KindViews<LedgerEntry> = {
  kind: LEDGER_ENTRY_KIND,
  highlight: LedgerEntryHighlight,
};
