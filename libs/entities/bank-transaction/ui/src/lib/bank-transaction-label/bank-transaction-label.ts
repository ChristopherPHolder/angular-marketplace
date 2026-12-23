import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  BANK_TRANSACTION_STATUSES,
  BankTransaction,
  bankTransactionOption,
} from '@marketplace/entities/bank-transaction/model';

/** Where it stands, in a word and a color: to match, matched, set aside. */
@Component({
  selector: 'entity-bank-transaction-label',
  imports: [Badge, TextPipe],
  templateUrl: './bank-transaction-label.html',
  styleUrl: './bank-transaction-label.scss',
})
export class BankTransactionLabel {
  readonly bankTransaction = input.required<BankTransaction>();

  protected readonly status = computed(() =>
    bankTransactionOption(
      BANK_TRANSACTION_STATUSES,
      this.bankTransaction().status,
    ),
  );
}
