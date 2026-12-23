import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  LEDGER_ENTRY_SIDE_OPTIONS,
  LEDGER_ENTRY_STATUSES,
  LedgerEntry,
} from '@marketplace/entities/ledger-entry/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LedgerEntryTitlePipe } from '../ledger-entry-title-pipe';

/** Entries in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-ledger-entry-board',
  imports: [
    DatePipe,
    LedgerEntryTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './ledger-entry-board.html',
  styleUrl: './ledger-entry-board.scss',
})
export class LedgerEntryBoard {
  readonly ledgerEntries = input.required<readonly LedgerEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    LEDGER_ENTRY_STATUSES.map((status) => {
      const all = this.ledgerEntries().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    }),
  );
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
}
