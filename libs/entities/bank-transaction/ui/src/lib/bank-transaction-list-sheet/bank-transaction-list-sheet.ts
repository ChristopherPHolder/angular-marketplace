import { Component, computed, input } from '@angular/core';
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

import { BankTransactionTitlePipe } from '../bank-transaction-title-pipe';

/** All bank movements as one table for paper, with sums below. */
@Component({
  selector: 'entity-bank-transaction-list-sheet',
  imports: [
    BankTransactionTitlePipe,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './bank-transaction-list-sheet.html',
  styleUrl: './bank-transaction-list-sheet.scss',
})
export class BankTransactionListSheet {
  readonly bankTransactions = input.required<readonly BankTransaction[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.bankTransactions();
    return {
      amount: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () =>
      this.bankTransactions().find((one) => one.amount)?.amount?.currency ??
      'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BANK_TRANSACTION_METHOD_OPTIONS =
    BANK_TRANSACTION_METHOD_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
