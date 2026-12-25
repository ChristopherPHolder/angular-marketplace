import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** Loading many products and keeping them healthy. */
@Service()
export class HomeStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'catalog-ops/home';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  protected override readonly moves = ['review', 'approved'] as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
