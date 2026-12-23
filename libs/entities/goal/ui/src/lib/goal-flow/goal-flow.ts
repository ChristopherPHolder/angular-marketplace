import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  GOAL_STATUSES,
  Goal,
  nextGoalStatuses,
} from '@marketplace/entities/goal/model';

/** Every status one goal can have, where it is now and what may come next. */
@Component({
  selector: 'entity-goal-flow',
  imports: [TextPipe],
  templateUrl: './goal-flow.html',
  styleUrl: './goal-flow.scss',
})
export class GoalFlow {
  readonly goal = input.required<Goal>();

  protected readonly looking = linkedSignal(() => this.goal().status);
  protected readonly steps = computed(() => {
    const next = nextGoalStatuses(this.goal());
    return GOAL_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.goal().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextGoalStatuses({ ...this.goal(), status: this.looking() });
    return GOAL_STATUSES.filter(({ value }) => next.includes(value));
  });
}
