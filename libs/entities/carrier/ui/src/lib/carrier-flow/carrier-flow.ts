import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  CARRIER_STATUSES,
  Carrier,
  nextCarrierStatuses,
} from '@marketplace/entities/carrier/model';

/** Every status one carrier can have, where it is now and what may come next. */
@Component({
  selector: 'entity-carrier-flow',
  imports: [TextPipe],
  templateUrl: './carrier-flow.html',
  styleUrl: './carrier-flow.scss',
})
export class CarrierFlow {
  readonly carrier = input.required<Carrier>();

  protected readonly looking = linkedSignal(() => this.carrier().status);
  protected readonly steps = computed(() => {
    const next = nextCarrierStatuses(this.carrier());
    return CARRIER_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.carrier().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextCarrierStatuses({
      ...this.carrier(),
      status: this.looking(),
    });
    return CARRIER_STATUSES.filter(({ value }) => next.includes(value));
  });
}
