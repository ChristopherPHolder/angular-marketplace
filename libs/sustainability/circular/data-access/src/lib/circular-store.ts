import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Taking used goods back and selling them again. */
@Service()
export class CircularStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'sustainability/circular';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = [
    'paid',
    'shipped',
    'cancelled',
    'returned',
  ] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
