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
import { MarketLoader } from '@marketplace/entities/market/data-access';

/** Changing one currency into another. */
@Service()
export class CurrencyConversionStore extends KindStore<
  BankTransaction,
  BankTransactionDraft
> {
  protected readonly domain = 'treasury/currency-conversion';
  protected readonly loader = inject(BankTransactionLoader);
  protected readonly repository = inject(BankTransactionRepository);
  protected override readonly moves = ['matched', 'ignored'] as const;
  readonly markets = moreOf(MarketLoader);
  readonly tradingMarket = oneOf(MarketLoader);
}
