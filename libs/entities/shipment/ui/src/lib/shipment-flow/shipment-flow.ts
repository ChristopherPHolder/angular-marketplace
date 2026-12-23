import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  SHIPMENT_STATUSES,
  Shipment,
  nextShipmentStatuses,
} from '@marketplace/entities/shipment/model';

/** Every status one delivery can have, where it is now and what may come next. */
@Component({
  selector: 'entity-shipment-flow',
  imports: [TextPipe],
  templateUrl: './shipment-flow.html',
  styleUrl: './shipment-flow.scss',
})
export class ShipmentFlow {
  readonly shipment = input.required<Shipment>();

  protected readonly looking = linkedSignal(() => this.shipment().status);
  protected readonly steps = computed(() => {
    const next = nextShipmentStatuses(this.shipment());
    return SHIPMENT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.shipment().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextShipmentStatuses({
      ...this.shipment(),
      status: this.looking(),
    });
    return SHIPMENT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
