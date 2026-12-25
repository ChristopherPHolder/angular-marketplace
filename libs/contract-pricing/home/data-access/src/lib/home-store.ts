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
import { ContractLoader } from '@marketplace/entities/contract/data-access';

/** Price lists and the agreements behind them. */
@Service()
export class HomeStore extends KindStore<PriceList, PriceListDraft> {
  protected readonly domain = 'contract-pricing/home';
  protected readonly loader = inject(PriceListLoader);
  protected readonly repository = inject(PriceListRepository);
  readonly contracts = moreOf(ContractLoader);
  readonly contract = oneOf(ContractLoader);
}
