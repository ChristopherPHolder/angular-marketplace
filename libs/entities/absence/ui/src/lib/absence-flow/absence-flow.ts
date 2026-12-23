import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  ABSENCE_STATUSES,
  Absence,
  nextAbsenceStatuses,
} from '@marketplace/entities/absence/model';

/** Every status one absence can have, where it is now and what may come next. */
@Component({
  selector: 'entity-absence-flow',
  imports: [TextPipe],
  templateUrl: './absence-flow.html',
  styleUrl: './absence-flow.scss',
})
export class AbsenceFlow {
  readonly absence = input.required<Absence>();

  protected readonly looking = linkedSignal(() => this.absence().status);
  protected readonly steps = computed(() => {
    const next = nextAbsenceStatuses(this.absence());
    return ABSENCE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.absence().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextAbsenceStatuses({
      ...this.absence(),
      status: this.looking(),
    });
    return ABSENCE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
