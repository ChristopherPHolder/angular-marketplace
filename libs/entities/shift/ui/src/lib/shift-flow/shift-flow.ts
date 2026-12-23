import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  SHIFT_STATUSES,
  Shift,
  nextShiftStatuses,
} from '@marketplace/entities/shift/model';

/** Every status one shift can have, where it is now and what may come next. */
@Component({
  selector: 'entity-shift-flow',
  imports: [TextPipe],
  templateUrl: './shift-flow.html',
  styleUrl: './shift-flow.scss',
})
export class ShiftFlow {
  readonly shift = input.required<Shift>();

  protected readonly looking = linkedSignal(() => this.shift().status);
  protected readonly steps = computed(() => {
    const next = nextShiftStatuses(this.shift());
    return SHIFT_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.shift().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextShiftStatuses({ ...this.shift(), status: this.looking() });
    return SHIFT_STATUSES.filter(({ value }) => next.includes(value));
  });
}
