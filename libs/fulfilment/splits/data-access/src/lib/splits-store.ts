import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Shipment, ShipmentDraft } from '@marketplace/entities/shipment/model';
import {
  ShipmentLoader,
  ShipmentRepository,
} from '@marketplace/entities/shipment/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';

/** Orders that travel in more than one parcel. */
@Service()
export class SplitsStore extends KindStore<Shipment, ShipmentDraft> {
  protected readonly domain = 'fulfilment/splits';
  protected readonly loader = inject(ShipmentLoader);
  protected readonly repository = inject(ShipmentRepository);
  protected override readonly moves = ['sent', 'cancelled'] as const;
  readonly orders = moreOf(OrderLoader);
  readonly order = oneOf(OrderLoader);
}
