import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';

import { LedgerEntryBoard } from '../ledger-entry-board/ledger-entry-board';
import { LedgerEntryMonth } from '../ledger-entry-month/ledger-entry-month';
import { LedgerEntryTimeline } from '../ledger-entry-timeline/ledger-entry-timeline';
import { LedgerEntryComparison } from '../ledger-entry-comparison/ledger-entry-comparison';
import { LedgerEntryBreakdown } from '../ledger-entry-breakdown/ledger-entry-breakdown';
import { LedgerEntryFigures } from '../ledger-entry-figures/ledger-entry-figures';
import { LedgerEntryListSheet } from '../ledger-entry-list-sheet/ledger-entry-list-sheet';
import { LedgerEntryBulk } from '../ledger-entry-bulk/ledger-entry-bulk';

/** The entries of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-ledger-entry-ways',
  imports: [
    LedgerEntryBoard,
    LedgerEntryBreakdown,
    LedgerEntryBulk,
    LedgerEntryComparison,
    LedgerEntryFigures,
    LedgerEntryListSheet,
    LedgerEntryMonth,
    LedgerEntryTimeline,
    TextPipe,
  ],
  templateUrl: './ledger-entry-ways.html',
  styleUrl: './ledger-entry-ways.scss',
})
export class LedgerEntryWays {
  readonly ledgerEntries = input.required<readonly LedgerEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: LedgerEntry['status'];
  }>();

  protected readonly way = signal('list');
}
