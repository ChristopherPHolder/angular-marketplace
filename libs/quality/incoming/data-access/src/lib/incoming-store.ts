import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Shipment, ShipmentDraft } from '@marketplace/entities/shipment/model';
import {
  ShipmentLoader,
  ShipmentRepository,
} from '@marketplace/entities/shipment/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** Checking goods as they arrive. */
@Service()
export class IncomingStore extends KindStore<Shipment, ShipmentDraft> {
  protected readonly domain = 'quality/incoming';
  protected readonly loader = inject(ShipmentLoader);
  protected readonly repository = inject(ShipmentRepository);
  protected override readonly moves = ['delivered', 'returned'] as const;
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}
