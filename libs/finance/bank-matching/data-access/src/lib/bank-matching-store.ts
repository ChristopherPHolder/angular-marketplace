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
import { LedgerStore } from '@marketplace/finance/ledger/data-access';
import { InvoiceLoader } from '@marketplace/entities/invoice/data-access';

/** Saying which payment belongs to which invoice. */
@Service()
export class BankMatchingStore extends KindStore<
  BankTransaction,
  BankTransactionDraft
> {
  protected readonly domain = 'finance/bank-matching';
  protected readonly loader = inject(BankTransactionLoader);
  protected readonly repository = inject(BankTransactionRepository);
  protected override readonly moves = ['ignored', 'new'] as const;
  protected override readonly leavesTracesIn = [inject(LedgerStore)];
  readonly invoices = moreOf(InvoiceLoader);
  readonly invoice = oneOf(InvoiceLoader);
}
