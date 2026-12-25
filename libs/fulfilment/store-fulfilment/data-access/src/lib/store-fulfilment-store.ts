import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { StoreLoader } from '@marketplace/entities/store/data-access';

/** Shops that pick and hand over orders. */
@Service()
export class StoreFulfilmentStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'fulfilment/store-fulfilment';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = ['ready', 'cancelled'] as const;
  readonly stores = moreOf(StoreLoader);
  readonly shop = oneOf(StoreLoader);
}
