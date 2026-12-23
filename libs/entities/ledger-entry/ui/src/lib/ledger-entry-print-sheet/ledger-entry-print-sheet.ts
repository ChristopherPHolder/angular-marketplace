import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  LEDGER_ENTRY_SIDE_OPTIONS,
  LedgerEntry,
} from '@marketplace/entities/ledger-entry/model';

import { LedgerEntryLabel } from '../ledger-entry-label/ledger-entry-label';
import { LedgerEntryTitlePipe } from '../ledger-entry-title-pipe';

/** One entry on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-ledger-entry-print-sheet',
  imports: [
    DatePipe,
    LedgerEntryLabel,
    LedgerEntryTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './ledger-entry-print-sheet.html',
  styleUrl: './ledger-entry-print-sheet.scss',
})
export class LedgerEntryPrintSheet {
  readonly ledgerEntry = input.required<LedgerEntry>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly LEDGER_ENTRY_SIDE_OPTIONS = LEDGER_ENTRY_SIDE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
