import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  BankTransaction,
  BankTransactionDraft,
} from '@marketplace/entities/bank-transaction/model';
import {
  BankTransactionLoader,
  BankTransactionRepository,
} from '@marketplace/entities/bank-transaction/data-access';
import { PaymentLoader } from '@marketplace/entities/payment/data-access';

/** Bank lines and payments, matched up. */
@Service()
export class ReconciliationStore extends KindStore<
  BankTransaction,
  BankTransactionDraft
> {
  protected readonly domain = 'commissions/reconciliation';
  protected readonly loader = inject(BankTransactionLoader);
  protected readonly repository = inject(BankTransactionRepository);
  protected override readonly moves = ['matched', 'ignored', 'new'] as const;
  readonly payments = moreOf(PaymentLoader);
  readonly payment = oneOf(PaymentLoader);
}
