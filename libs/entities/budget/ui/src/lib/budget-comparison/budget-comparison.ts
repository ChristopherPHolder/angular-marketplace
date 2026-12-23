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

/** Up to four budgets next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-budget-comparison',
  imports: [
    BudgetTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './budget-comparison.html',
  styleUrl: './budget-comparison.scss',
})
export class BudgetComparison {
  readonly budgets = input.required<readonly Budget[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.budgets()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.budgets().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    amount: [...this.compared()].sort(
      (a, b) => (b.amount?.amount ?? 0) - (a.amount?.amount ?? 0),
    )[0]?.id,
    spent: [...this.compared()].sort(
      (a, b) => (b.spent?.amount ?? 0) - (a.spent?.amount ?? 0),
    )[0]?.id,
    warnAt: [...this.compared()].sort(
      (a, b) => (b.warnAt ?? 0) - (a.warnAt ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Budget): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BUDGET_PERIOD_OPTIONS = BUDGET_PERIOD_OPTIONS;
}
