import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  CONSIGNMENT_STATUSES,
  Consignment,
  nextConsignmentStatuses,
} from '@marketplace/entities/consignment/model';

/** Every status one consignment can have, where it is now and what may come next. */
@Component({
  selector: 'entity-consignment-flow',
  imports: [TextPipe],
  templateUrl: './consignment-flow.html',
  styleUrl: './consignment-flow.scss',
})
export class ConsignmentFlow {
  readonly consignment = input.required<Consignment>();

  protected readonly looking = linkedSignal(() => this.consignment().status);
  protected readonly steps = computed(() => {
    const next = nextConsignmentStatuses(this.consignment());
    return CONSIGNMENT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.consignment().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextConsignmentStatuses({
      ...this.consignment(),
      status: this.looking(),
    });
    return CONSIGNMENT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
