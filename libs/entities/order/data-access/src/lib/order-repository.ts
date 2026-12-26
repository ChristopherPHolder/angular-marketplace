import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Order,
  OrderDraft,
  ORDER_KIND,
} from '@marketplace/entities/order/model';

/** The orders of the current market, from our own backend. */
@Service()
export class OrderRepository extends KindRepository<Order, OrderDraft> {
  readonly kind = ORDER_KIND;
}
