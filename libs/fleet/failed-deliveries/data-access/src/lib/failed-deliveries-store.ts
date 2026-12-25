import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Shipment, ShipmentDraft } from '@marketplace/entities/shipment/model';
import {
  ShipmentLoader,
  ShipmentRepository,
} from '@marketplace/entities/shipment/data-access';
import { RoutesStore } from '@marketplace/fleet/routes/data-access';

/** What did not reach anybody. */
@Service()
export class FailedDeliveriesStore extends KindStore<Shipment, ShipmentDraft> {
  protected readonly domain = 'fleet/failed-deliveries';
  protected readonly loader = inject(ShipmentLoader);
  protected readonly repository = inject(ShipmentRepository);
  protected override readonly moves = ['sent', 'returned'] as const;
  protected override readonly hears = ['delivery.failed'];
  protected override readonly leavesTracesIn = [inject(RoutesStore)];
}
