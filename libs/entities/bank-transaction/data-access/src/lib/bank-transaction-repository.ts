import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  BankTransaction,
  BankTransactionDraft,
  BANK_TRANSACTION_KIND,
} from '@marketplace/entities/bank-transaction/model';

/** The bank movements of the current market, from our own backend. */
@Service()
export class BankTransactionRepository extends KindRepository<
  BankTransaction,
  BankTransactionDraft
> {
  readonly kind = BANK_TRANSACTION_KIND;
}
