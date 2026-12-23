import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  REQUISITION_STATUSES,
  Requisition,
  nextRequisitionStatuses,
} from '@marketplace/entities/requisition/model';

/** Every status one requisition can have, where it is now and what may come next. */
@Component({
  selector: 'entity-requisition-flow',
  imports: [TextPipe],
  templateUrl: './requisition-flow.html',
  styleUrl: './requisition-flow.scss',
})
export class RequisitionFlow {
  readonly requisition = input.required<Requisition>();

  protected readonly looking = linkedSignal(() => this.requisition().status);
  protected readonly steps = computed(() => {
    const next = nextRequisitionStatuses(this.requisition());
    return REQUISITION_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.requisition().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextRequisitionStatuses({
      ...this.requisition(),
      status: this.looking(),
    });
    return REQUISITION_STATUSES.filter(({ value }) => next.includes(value));
  });
}
