import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  BUDGET_STATUSES,
  Budget,
  budgetOption,
} from '@marketplace/entities/budget/model';

/** Where it stands, in a word and a color: planned, in use, closed, archived. */
@Component({
  selector: 'entity-budget-label',
  imports: [Badge, TextPipe],
  templateUrl: './budget-label.html',
  styleUrl: './budget-label.scss',
})
export class BudgetLabel {
  readonly budget = input.required<Budget>();

  protected readonly status = computed(() =>
    budgetOption(BUDGET_STATUSES, this.budget().status),
  );
}
