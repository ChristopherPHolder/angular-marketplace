import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Shipment, ShipmentDraft } from '@marketplace/entities/shipment/model';
import {
  ShipmentLoader,
  ShipmentRepository,
} from '@marketplace/entities/shipment/data-access';
import { CarrierLoader } from '@marketplace/entities/carrier/data-access';

/** Labels that bring parcels home. */
@Service()
export class LabelsStore extends KindStore<Shipment, ShipmentDraft> {
  protected readonly domain = 'returns-center/labels';
  protected readonly loader = inject(ShipmentLoader);
  protected readonly repository = inject(ShipmentRepository);
  protected override readonly moves = ['sent', 'cancelled'] as const;
  readonly carriers = moreOf(CarrierLoader);
  readonly carrier = oneOf(CarrierLoader);
}
