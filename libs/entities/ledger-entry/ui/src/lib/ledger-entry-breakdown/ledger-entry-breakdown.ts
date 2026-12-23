import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  LEDGER_ENTRY_SIDE_OPTIONS,
  LEDGER_ENTRY_STATUSES,
  LedgerEntry,
} from '@marketplace/entities/ledger-entry/model';

/** How many entries there are of each kind and what they add up to. */
@Component({
  selector: 'entity-ledger-entry-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './ledger-entry-breakdown.html',
  styleUrl: './ledger-entry-breakdown.scss',
})
export class LedgerEntryBreakdown {
  readonly ledgerEntries = input.required<readonly LedgerEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'side'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? LEDGER_ENTRY_STATUSES : LEDGER_ENTRY_SIDE_OPTIONS;
    const all = this.ledgerEntries();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.ledgerEntries().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
}
