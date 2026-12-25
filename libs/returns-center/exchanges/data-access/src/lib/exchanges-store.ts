import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** Swapping instead of refunding. */
@Service()
export class ExchangesStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'returns-center/exchanges';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = ['shipped', 'cancelled'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
