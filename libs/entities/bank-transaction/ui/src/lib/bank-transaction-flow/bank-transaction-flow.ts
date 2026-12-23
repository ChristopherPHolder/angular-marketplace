import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  BANK_TRANSACTION_STATUSES,
  BankTransaction,
  nextBankTransactionStatuses,
} from '@marketplace/entities/bank-transaction/model';

/** Every status one bank movement can have, where it is now and what may come next. */
@Component({
  selector: 'entity-bank-transaction-flow',
  imports: [TextPipe],
  templateUrl: './bank-transaction-flow.html',
  styleUrl: './bank-transaction-flow.scss',
})
export class BankTransactionFlow {
  readonly bankTransaction = input.required<BankTransaction>();

  protected readonly looking = linkedSignal(
    () => this.bankTransaction().status,
  );
  protected readonly steps = computed(() => {
    const next = nextBankTransactionStatuses(this.bankTransaction());
    return BANK_TRANSACTION_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.bankTransaction().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextBankTransactionStatuses({
      ...this.bankTransaction(),
      status: this.looking(),
    });
    return BANK_TRANSACTION_STATUSES.filter(({ value }) =>
      next.includes(value),
    );
  });
}
