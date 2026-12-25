import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Shipment } from '@marketplace/entities/shipment/model';
import { ShipmentRepository } from './shipment-repository';

/** Loads deliveries for a page, and follows what is asked for. */
@Service()
export class ShipmentLoader extends KindLoader<Shipment> {
  protected readonly repository = inject(ShipmentRepository);
}
