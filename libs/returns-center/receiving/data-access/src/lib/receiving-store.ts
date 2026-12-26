import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Shipment, ShipmentDraft } from '@marketplace/entities/shipment/model';
import {
  ShipmentLoader,
  ShipmentRepository,
} from '@marketplace/entities/shipment/data-access';
import { TaskLoader } from '@marketplace/entities/task/data-access';

/** Parcels arriving at the returns dock. */
@Service()
export class ReceivingStore extends KindStore<Shipment, ShipmentDraft> {
  protected readonly domain = 'returns-center/receiving';
  protected readonly loader = inject(ShipmentLoader);
  protected readonly repository = inject(ShipmentRepository);
  protected override readonly moves = ['delayed', 'returned', 'lost'] as const;
  readonly tasks = moreOf(TaskLoader);
  readonly task = oneOf(TaskLoader);
}
