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
import { MetricLoader } from '@marketplace/entities/metric/data-access';

/** Accounts, what moves through them, and what is left. */
@Service()
export class HomeStore extends KindStore<
  BankTransaction,
  BankTransactionDraft
> {
  protected readonly domain = 'treasury/home';
  protected readonly loader = inject(BankTransactionLoader);
  protected readonly repository = inject(BankTransactionRepository);
  protected override readonly moves = ['matched', 'ignored'] as const;
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
