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

/** Up to four entries next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-ledger-entry-comparison',
  imports: [
    DatePipe,
    LedgerEntryTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './ledger-entry-comparison.html',
  styleUrl: './ledger-entry-comparison.scss',
})
export class LedgerEntryComparison {
  readonly ledgerEntries = input.required<readonly LedgerEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.ledgerEntries()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.ledgerEntries().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    amount: [...this.compared()].sort(
      (a, b) => (b.amount?.amount ?? 0) - (a.amount?.amount ?? 0),
    )[0]?.id,
    taxRate: [...this.compared()].sort(
      (a, b) => (b.taxRate ?? 0) - (a.taxRate ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof LedgerEntry): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly LEDGER_ENTRY_SIDE_OPTIONS = LEDGER_ENTRY_SIDE_OPTIONS;
}
