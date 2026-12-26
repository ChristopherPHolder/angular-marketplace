import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Shipment, ShipmentDraft } from '@marketplace/entities/shipment/model';
import {
  ShipmentLoader,
  ShipmentRepository,
} from '@marketplace/entities/shipment/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Where a parcel is. */
@Service()
export class DeliveryStore extends KindStore<Shipment, ShipmentDraft> {
  protected readonly domain = 'orders/delivery';
  protected readonly loader = inject(ShipmentLoader);
  protected readonly repository = inject(ShipmentRepository);
  protected override readonly always = { side: 'buying' } as const;
  protected override readonly hears = [
    'order.shipped',
    'order.packed',
    'parcel.delivered',
  ];
  readonly orders = moreOf(OrderLoader, { side: 'buying' });
  readonly order = oneOf(OrderLoader);
}
