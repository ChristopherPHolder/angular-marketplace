import { Component, computed, input } from '@angular/core';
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

import { LedgerEntryTitlePipe } from '../ledger-entry-title-pipe';

/** All entries as one table for paper, with sums below. */
@Component({
  selector: 'entity-ledger-entry-list-sheet',
  imports: [DatePipe, LedgerEntryTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './ledger-entry-list-sheet.html',
  styleUrl: './ledger-entry-list-sheet.scss',
})
export class LedgerEntryListSheet {
  readonly ledgerEntries = input.required<readonly LedgerEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.ledgerEntries();
    return {
      amount: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () =>
      this.ledgerEntries().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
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
