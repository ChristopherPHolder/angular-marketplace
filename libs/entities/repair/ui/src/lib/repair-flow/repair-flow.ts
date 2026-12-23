import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  REPAIR_STATUSES,
  Repair,
  nextRepairStatuses,
} from '@marketplace/entities/repair/model';

/** Every status one repair can have, where it is now and what may come next. */
@Component({
  selector: 'entity-repair-flow',
  imports: [TextPipe],
  templateUrl: './repair-flow.html',
  styleUrl: './repair-flow.scss',
})
export class RepairFlow {
  readonly repair = input.required<Repair>();

  protected readonly looking = linkedSignal(() => this.repair().status);
  protected readonly steps = computed(() => {
    const next = nextRepairStatuses(this.repair());
    return REPAIR_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.repair().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextRepairStatuses({
      ...this.repair(),
      status: this.looking(),
    });
    return REPAIR_STATUSES.filter(({ value }) => next.includes(value));
  });
}
