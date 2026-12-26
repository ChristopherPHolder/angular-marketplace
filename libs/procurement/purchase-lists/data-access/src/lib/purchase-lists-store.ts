import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Lists of things bought again and again. */
@Service()
export class PurchaseListsStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'procurement/purchase-lists';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
