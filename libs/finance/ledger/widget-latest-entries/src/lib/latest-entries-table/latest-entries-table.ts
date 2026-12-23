import { Component, input } from '@angular/core';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  LEDGER_ENTRY_SIDE_OPTIONS,
  LedgerEntry,
} from '@marketplace/entities/ledger-entry/model';
import {
  LedgerEntryLabel,
  LedgerEntryTitlePipe,
} from '@marketplace/entities/ledger-entry/ui';
import { LatestEntriesOptions } from '../latest-entries-options';

/** Lines to compare, with the columns that say most. */
@Component({
  selector: 'finance-latest-entries-table',
  imports: [
    ChoicePipe,
    LedgerEntryLabel,
    LedgerEntryTitlePipe,
    Link,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './latest-entries-table.html',
  styles: `
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
})
export class LatestEntriesTable {
  readonly options = input.required<LatestEntriesOptions>();
  readonly ledgerEntries = input.required<readonly LedgerEntry[]>();

  protected readonly sideOptions = LEDGER_ENTRY_SIDE_OPTIONS;
}
