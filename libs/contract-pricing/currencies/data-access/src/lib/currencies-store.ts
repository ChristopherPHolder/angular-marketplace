import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  PriceList,
  PriceListDraft,
} from '@marketplace/entities/price-list/model';
import {
  PriceListLoader,
  PriceListRepository,
} from '@marketplace/entities/price-list/data-access';
import { MarketLoader } from '@marketplace/entities/market/data-access';

/** Prices kept in more than one currency. */
@Service()
export class CurrenciesStore extends KindStore<PriceList, PriceListDraft> {
  protected readonly domain = 'contract-pricing/currencies';
  protected readonly loader = inject(PriceListLoader);
  protected readonly repository = inject(PriceListRepository);
  readonly markets = moreOf(MarketLoader);
  readonly tradingMarket = oneOf(MarketLoader);
}
