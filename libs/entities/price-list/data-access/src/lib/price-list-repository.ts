import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  PriceList,
  PriceListDraft,
  PRICE_LIST_KIND,
} from '@marketplace/entities/price-list/model';

/** The price lists of the current market, from our own backend. */
@Service()
export class PriceListRepository extends KindRepository<
  PriceList,
  PriceListDraft
> {
  readonly kind = PRICE_LIST_KIND;
}
