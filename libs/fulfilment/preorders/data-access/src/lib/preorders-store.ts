import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Selling what hasn’t arrived yet. */
@Service()
export class PreordersStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'fulfilment/preorders';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  protected override readonly moves = ['approved', 'retired'] as const;
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}
