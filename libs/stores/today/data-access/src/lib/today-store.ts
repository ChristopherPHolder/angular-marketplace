import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { StoreLoader } from '@marketplace/entities/store/data-access';

/** The day in one store. */
@Service()
export class TodayStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'stores/today';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = ['ready', 'delivered'] as const;
  readonly stores = moreOf(StoreLoader);
  readonly shop = oneOf(StoreLoader);
}
