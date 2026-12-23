import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BANK_TRANSACTION_METHOD_OPTIONS,
  BankTransaction,
} from '@marketplace/entities/bank-transaction/model';

import { BankTransactionLabel } from '../bank-transaction-label/bank-transaction-label';
import { BankTransactionTitlePipe } from '../bank-transaction-title-pipe';

/** One bank movement on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-bank-transaction-print-sheet',
  imports: [
    BankTransactionLabel,
    BankTransactionTitlePipe,
    DatePipe,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './bank-transaction-print-sheet.html',
  styleUrl: './bank-transaction-print-sheet.scss',
})
export class BankTransactionPrintSheet {
  readonly bankTransaction = input.required<BankTransaction>();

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
