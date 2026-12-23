import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BANK_TRANSACTION_METHOD_OPTIONS,
  BankTransaction,
} from '@marketplace/entities/bank-transaction/model';

import { BankTransactionTitlePipe } from '../bank-transaction-title-pipe';

/** Everything about one bank movement beside a list, in groups that fold. */
@Component({
  selector: 'entity-bank-transaction-detail-panel',
  imports: [BankTransactionTitlePipe, DatePipe, MoneyPipe, TextPipe],
  templateUrl: './bank-transaction-detail-panel.html',
  styleUrl: './bank-transaction-detail-panel.scss',
})
export class BankTransactionDetailPanel {
  readonly bankTransaction = input.required<BankTransaction>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BANK_TRANSACTION_METHOD_OPTIONS =
    BANK_TRANSACTION_METHOD_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.bankTransaction().id);
    this.copied.set(true);
  }
}
