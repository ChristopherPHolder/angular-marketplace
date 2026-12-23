import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  BankTransaction,
  isMoneyIn,
} from '@marketplace/entities/bank-transaction/model';

/** What people look for in a bank movement. Every larger view has it in it. */
@Component({
  selector: 'entity-bank-transaction-highlight',
  imports: [TextPipe],
  templateUrl: './bank-transaction-highlight.html',
  styleUrl: './bank-transaction-highlight.scss',
})
export class BankTransactionHighlight {
  readonly bankTransaction = input.required<BankTransaction>();

  protected readonly incoming = computed(() =>
    isMoneyIn(this.bankTransaction()),
  );
}
