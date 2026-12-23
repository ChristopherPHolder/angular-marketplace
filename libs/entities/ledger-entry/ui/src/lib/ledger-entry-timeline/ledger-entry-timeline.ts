import { Component, computed, input, signal } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { LedgerEntryTitlePipe } from '../ledger-entry-title-pipe';

/** Entries in the order of booked on, month by month. */
@Component({
  selector: 'entity-ledger-entry-timeline',
  imports: [
    DatePipe,
    LedgerEntryTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './ledger-entry-timeline.html',
  styleUrl: './ledger-entry-timeline.scss',
})
export class LedgerEntryTimeline {
  readonly ledgerEntries = input.required<readonly LedgerEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.ledgerEntries()
      .filter((one) => one.bookedOn)
      .sort((a, b) => (a.bookedOn ?? '').localeCompare(b.bookedOn ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, LedgerEntry[]>();
    for (const one of dated) {
      const month = (one.bookedOn ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly LEDGER_ENTRY_SIDE_OPTIONS = LEDGER_ENTRY_SIDE_OPTIONS;
}
