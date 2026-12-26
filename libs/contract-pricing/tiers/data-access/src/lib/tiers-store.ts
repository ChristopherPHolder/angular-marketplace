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
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Lower unit prices for larger quantities. */
@Service()
export class TiersStore extends KindStore<PriceList, PriceListDraft> {
  protected readonly domain = 'contract-pricing/tiers';
  protected readonly loader = inject(PriceListLoader);
  protected readonly repository = inject(PriceListRepository);
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
