import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BANK_TRANSACTION_METHOD_OPTIONS,
  BANK_TRANSACTION_STATUSES,
  BankTransaction,
} from '@marketplace/entities/bank-transaction/model';

/** How many bank movements there are of each kind and what they add up to. */
@Component({
  selector: 'entity-bank-transaction-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './bank-transaction-breakdown.html',
  styleUrl: './bank-transaction-breakdown.scss',
})
export class BankTransactionBreakdown {
  readonly bankTransactions = input.required<readonly BankTransaction[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'method'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? BANK_TRANSACTION_STATUSES
        : BANK_TRANSACTION_METHOD_OPTIONS;
    const all = this.bankTransactions();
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
      this.bankTransactions().find((one) => one.amount)?.amount?.currency ??
      'EUR',
  );
}
