import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  TILL_STATUSES,
  Till,
  nextTillStatuses,
} from '@marketplace/entities/till/model';

/** Every status one till can have, where it is now and what may come next. */
@Component({
  selector: 'entity-till-flow',
  imports: [TextPipe],
  templateUrl: './till-flow.html',
  styleUrl: './till-flow.scss',
})
export class TillFlow {
  readonly till = input.required<Till>();

  protected readonly looking = linkedSignal(() => this.till().status);
  protected readonly steps = computed(() => {
    const next = nextTillStatuses(this.till());
    return TILL_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.till().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextTillStatuses({ ...this.till(), status: this.looking() });
    return TILL_STATUSES.filter(({ value }) => next.includes(value));
  });
}
