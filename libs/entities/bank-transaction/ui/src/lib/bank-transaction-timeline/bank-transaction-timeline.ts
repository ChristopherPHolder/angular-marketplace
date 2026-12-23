import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BANK_TRANSACTION_METHOD_OPTIONS,
  BankTransaction,
} from '@marketplace/entities/bank-transaction/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BankTransactionTitlePipe } from '../bank-transaction-title-pipe';

/** Bank movements in the order of booked, month by month. */
@Component({
  selector: 'entity-bank-transaction-timeline',
  imports: [
    BankTransactionTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './bank-transaction-timeline.html',
  styleUrl: './bank-transaction-timeline.scss',
})
export class BankTransactionTimeline {
  readonly bankTransactions = input.required<readonly BankTransaction[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.bankTransactions()
      .filter((one) => one.bookedAt)
      .sort((a, b) => (a.bookedAt ?? '').localeCompare(b.bookedAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, BankTransaction[]>();
    for (const one of dated) {
      const month = (one.bookedAt ?? '').slice(0, 7);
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
  protected readonly BANK_TRANSACTION_METHOD_OPTIONS =
    BANK_TRANSACTION_METHOD_OPTIONS;
}
