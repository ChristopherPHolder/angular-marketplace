import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { BankTransaction } from '@marketplace/entities/bank-transaction/model';
import { BankTransactionRepository } from './bank-transaction-repository';

/** Loads bank movements for a page, and follows what is asked for. */
@Service()
export class BankTransactionLoader extends KindLoader<BankTransaction> {
  protected readonly repository = inject(BankTransactionRepository);
}
