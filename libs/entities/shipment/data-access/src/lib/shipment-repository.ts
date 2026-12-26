import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  Shipment,
  ShipmentDraft,
  SHIPMENT_KIND,
} from '@marketplace/entities/shipment/model';

/** The deliveries of the current market, from our own backend. */
@Service()
export class ShipmentRepository extends KindRepository<
  Shipment,
  ShipmentDraft
> {
  readonly kind = SHIPMENT_KIND;
}
