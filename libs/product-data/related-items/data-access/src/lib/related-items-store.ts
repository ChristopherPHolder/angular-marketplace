import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { ItemsStore } from '@marketplace/product-data/items/data-access';

/** What goes with what. */
@Service()
export class RelatedItemsStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'product-data/related-items';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  protected override readonly leavesTracesIn = [inject(ItemsStore)];
}
