import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BUDGET_PERIOD_OPTIONS,
  Budget,
} from '@marketplace/entities/budget/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BudgetTitlePipe } from '../budget-title-pipe';

/** Budgets in the order of from, month by month. */
@Component({
  selector: 'entity-budget-timeline',
  imports: [
    BudgetTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './budget-timeline.html',
  styleUrl: './budget-timeline.scss',
})
export class BudgetTimeline {
  readonly budgets = input.required<readonly Budget[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.budgets()
      .filter((one) => one.startsAt)
      .sort((a, b) => (a.startsAt ?? '').localeCompare(b.startsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Budget[]>();
    for (const one of dated) {
      const month = (one.startsAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BUDGET_PERIOD_OPTIONS = BUDGET_PERIOD_OPTIONS;
}
