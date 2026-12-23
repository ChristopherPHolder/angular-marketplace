import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BUDGET_PERIOD_OPTIONS,
  BUDGET_STATUSES,
  Budget,
} from '@marketplace/entities/budget/model';

/** How many budgets there are of each kind and what they add up to. */
@Component({
  selector: 'entity-budget-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './budget-breakdown.html',
  styleUrl: './budget-breakdown.scss',
})
export class BudgetBreakdown {
  readonly budgets = input.required<readonly Budget[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'period'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? BUDGET_STATUSES : BUDGET_PERIOD_OPTIONS;
    const all = this.budgets();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.budgets().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
}
