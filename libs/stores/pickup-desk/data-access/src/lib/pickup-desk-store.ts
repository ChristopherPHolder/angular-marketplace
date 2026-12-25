import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';

/** Orders waiting to be fetched. */
@Service()
export class PickupDeskStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'stores/pickup-desk';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = ['delivered', 'cancelled'] as const;
}
