import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { ShipmentRepository } from '@marketplace/entities/shipment/data-access';
import {
  Shipment,
  ShipmentDraft,
  SHIPMENT_KIND,
} from '@marketplace/entities/shipment/model';
import { shipmentMother } from './shipment.mother';

/** Keeps deliveries in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class ShipmentRepositoryFake extends KindRepositoryFake<
  Shipment,
  ShipmentDraft
> {
  readonly kind = SHIPMENT_KIND;
  protected readonly mother = shipmentMother;
}

export function provideShipmentRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ShipmentRepositoryFake,
    { provide: ShipmentRepository, useExisting: ShipmentRepositoryFake },
  ]);
}
