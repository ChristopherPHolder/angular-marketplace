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
import { CompanyLoader } from '@marketplace/entities/company/data-access';

/** Prices agreed with one customer. */
@Service()
export class CustomerPricesStore extends KindStore<PriceList, PriceListDraft> {
  protected readonly domain = 'contract-pricing/customer-prices';
  protected readonly loader = inject(PriceListLoader);
  protected readonly repository = inject(PriceListRepository);
  readonly companies = moreOf(CompanyLoader);
  readonly company = oneOf(CompanyLoader);
}
