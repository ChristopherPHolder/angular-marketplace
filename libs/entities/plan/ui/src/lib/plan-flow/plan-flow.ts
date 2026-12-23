import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  PLAN_STATUSES,
  Plan,
  nextPlanStatuses,
} from '@marketplace/entities/plan/model';

/** Every status one plan can have, where it is now and what may come next. */
@Component({
  selector: 'entity-plan-flow',
  imports: [TextPipe],
  templateUrl: './plan-flow.html',
  styleUrl: './plan-flow.scss',
})
export class PlanFlow {
  readonly plan = input.required<Plan>();

  protected readonly looking = linkedSignal(() => this.plan().status);
  protected readonly steps = computed(() => {
    const next = nextPlanStatuses(this.plan());
    return PLAN_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.plan().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextPlanStatuses({ ...this.plan(), status: this.looking() });
    return PLAN_STATUSES.filter(({ value }) => next.includes(value));
  });
}
