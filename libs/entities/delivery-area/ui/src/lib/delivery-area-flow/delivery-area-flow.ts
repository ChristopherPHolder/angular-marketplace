import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  DELIVERY_AREA_STATUSES,
  DeliveryArea,
  nextDeliveryAreaStatuses,
} from '@marketplace/entities/delivery-area/model';

/** Every status one delivery area can have, where it is now and what may come next. */
@Component({
  selector: 'entity-delivery-area-flow',
  imports: [TextPipe],
  templateUrl: './delivery-area-flow.html',
  styleUrl: './delivery-area-flow.scss',
})
export class DeliveryAreaFlow {
  readonly deliveryArea = input.required<DeliveryArea>();

  protected readonly looking = linkedSignal(() => this.deliveryArea().status);
  protected readonly steps = computed(() => {
    const next = nextDeliveryAreaStatuses(this.deliveryArea());
    return DELIVERY_AREA_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.deliveryArea().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextDeliveryAreaStatuses({
      ...this.deliveryArea(),
      status: this.looking(),
    });
    return DELIVERY_AREA_STATUSES.filter(({ value }) => next.includes(value));
  });
}
