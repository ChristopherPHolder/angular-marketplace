import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';

/** Handing over something large in person. */
@Service()
export class HandoverStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'orders/handover';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly always = { side: 'buying' } as const;
}
