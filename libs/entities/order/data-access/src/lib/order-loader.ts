import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Order } from '@marketplace/entities/order/model';
import { OrderRepository } from './order-repository';

/** Loads orders for a page, and follows what is asked for. */
@Service()
export class OrderLoader extends KindLoader<Order> {
  protected readonly repository = inject(OrderRepository);
}
