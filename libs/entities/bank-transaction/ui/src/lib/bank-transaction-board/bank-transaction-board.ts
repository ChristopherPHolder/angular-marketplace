import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BANK_TRANSACTION_METHOD_OPTIONS,
  BANK_TRANSACTION_STATUSES,
  BankTransaction,
} from '@marketplace/entities/bank-transaction/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BankTransactionTitlePipe } from '../bank-transaction-title-pipe';

/** Bank movements in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-bank-transaction-board',
  imports: [
    BankTransactionTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './bank-transaction-board.html',
  styleUrl: './bank-transaction-board.scss',
})
export class BankTransactionBoard {
  readonly bankTransactions = input.required<readonly BankTransaction[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    BANK_TRANSACTION_STATUSES.map((status) => {
      const all = this.bankTransactions().filter(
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
}
