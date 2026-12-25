import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** Orders waiting to leave, and the trouble in their way. */
@Service()
export class HomeStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'fulfilment/home';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = ['preparing', 'cancelled'] as const;
  readonly shipments = moreOf(ShipmentLoader);
  readonly shipment = oneOf(ShipmentLoader);
}
