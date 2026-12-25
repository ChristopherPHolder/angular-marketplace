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

/** Money in other currencies, and what it might lose. */
@Service()
export class ExchangeRiskStore extends KindStore<
  BankTransaction,
  BankTransactionDraft
> {
  protected readonly domain = 'cross-border/exchange-risk';
  protected readonly loader = inject(BankTransactionLoader);
  protected readonly repository = inject(BankTransactionRepository);
  protected override readonly moves = ['matched', 'ignored'] as const;
  readonly metrics = moreOf(MetricLoader);
  readonly metric = oneOf(MetricLoader);
}
