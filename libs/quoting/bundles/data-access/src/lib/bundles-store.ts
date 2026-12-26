import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { PriceListLoader } from '@marketplace/entities/price-list/data-access';

/** Products sold together at one price. */
@Service()
export class BundlesStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'quoting/bundles';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  protected override readonly moves = ['approved', 'retired'] as const;
  readonly priceLists = moreOf(PriceListLoader);
  readonly priceList = oneOf(PriceListLoader);
}
