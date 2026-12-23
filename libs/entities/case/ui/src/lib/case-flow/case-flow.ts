import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  CASE_STATUSES,
  Case,
  nextCaseStatuses,
} from '@marketplace/entities/case/model';

/** Every status one case can have, where it is now and what may come next. */
@Component({
  selector: 'entity-case-flow',
  imports: [TextPipe],
  templateUrl: './case-flow.html',
  styleUrl: './case-flow.scss',
})
export class CaseFlow {
  readonly case = input.required<Case>();

  protected readonly looking = linkedSignal(() => this.case().status);
  protected readonly steps = computed(() => {
    const next = nextCaseStatuses(this.case());
    return CASE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.case().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextCaseStatuses({ ...this.case(), status: this.looking() });
    return CASE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
