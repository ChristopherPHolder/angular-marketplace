import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';

/** The catalogue. */
@Service()
export class ItemsStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'product-data/items';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  protected override readonly moves = ['review', 'retired'] as const;
}
