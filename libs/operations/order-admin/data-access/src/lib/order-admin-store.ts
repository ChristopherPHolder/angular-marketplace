import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Order, OrderDraft } from '@marketplace/entities/order/model';
import {
  OrderLoader,
  OrderRepository,
} from '@marketplace/entities/order/data-access';
import { ShipmentLoader } from '@marketplace/entities/shipment/data-access';

/** Looking into orders. */
@Service()
export class OrderAdminStore extends KindStore<Order, OrderDraft> {
  protected readonly domain = 'operations/order-admin';
  protected readonly loader = inject(OrderLoader);
  protected readonly repository = inject(OrderRepository);
  protected override readonly moves = [
    'paid',
    'preparing',
    'shipped',
    'delivered',
    'cancelled',
  ] as const;
  readonly shipments = moreOf(ShipmentLoader);
  readonly shipment = oneOf(ShipmentLoader);
}
