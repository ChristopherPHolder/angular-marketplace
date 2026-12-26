import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Shipment, ShipmentDraft } from '@marketplace/entities/shipment/model';
import {
  ShipmentLoader,
  ShipmentRepository,
} from '@marketplace/entities/shipment/data-access';
import { PackingStore } from '@marketplace/warehouse/packing/data-access';

/** Handing parcels to whoever takes them. */
@Service()
export class DispatchStore extends KindStore<Shipment, ShipmentDraft> {
  protected readonly domain = 'warehouse/dispatch';
  protected readonly loader = inject(ShipmentLoader);
  protected readonly repository = inject(ShipmentRepository);
  protected override readonly moves = ['sent', 'cancelled'] as const;
  protected override readonly leavesTracesIn = [inject(PackingStore)];
}
