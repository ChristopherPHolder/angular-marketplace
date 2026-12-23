import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  BUDGET_STATUSES,
  Budget,
  nextBudgetStatuses,
} from '@marketplace/entities/budget/model';

/** Every status one budget can have, where it is now and what may come next. */
@Component({
  selector: 'entity-budget-flow',
  imports: [TextPipe],
  templateUrl: './budget-flow.html',
  styleUrl: './budget-flow.scss',
})
export class BudgetFlow {
  readonly budget = input.required<Budget>();

  protected readonly looking = linkedSignal(() => this.budget().status);
  protected readonly steps = computed(() => {
    const next = nextBudgetStatuses(this.budget());
    return BUDGET_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.budget().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextBudgetStatuses({
      ...this.budget(),
      status: this.looking(),
    });
    return BUDGET_STATUSES.filter(({ value }) => next.includes(value));
  });
}
