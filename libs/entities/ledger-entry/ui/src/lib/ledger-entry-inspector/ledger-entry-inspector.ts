import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { LedgerEntry } from '@marketplace/entities/ledger-entry/model';

import { LedgerEntryDetailPanel } from '../ledger-entry-detail-panel/ledger-entry-detail-panel';
import { LedgerEntryPrintSheet } from '../ledger-entry-print-sheet/ledger-entry-print-sheet';
import { LedgerEntryQuickEdit } from '../ledger-entry-quick-edit/ledger-entry-quick-edit';
import { LedgerEntryActivity } from '../ledger-entry-activity/ledger-entry-activity';
import { LedgerEntryFlow } from '../ledger-entry-flow/ledger-entry-flow';

/** More ways to look at one entry. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-ledger-entry-inspector',
  imports: [
    LedgerEntryActivity,
    LedgerEntryDetailPanel,
    LedgerEntryFlow,
    LedgerEntryPrintSheet,
    LedgerEntryQuickEdit,
    TextPipe,
  ],
  templateUrl: './ledger-entry-inspector.html',
  styleUrl: './ledger-entry-inspector.scss',
})
export class LedgerEntryInspector {
  readonly ledgerEntry = input.required<LedgerEntry>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<LedgerEntry>>();

  protected readonly way = signal('');
}
