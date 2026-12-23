import { Component, computed, input } from '@angular/core';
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

import { BudgetTitlePipe } from '../budget-title-pipe';

/** All budgets as one table for paper, with sums below. */
@Component({
  selector: 'entity-budget-list-sheet',
  imports: [BudgetTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './budget-list-sheet.html',
  styleUrl: './budget-list-sheet.scss',
})
export class BudgetListSheet {
  readonly budgets = input.required<readonly Budget[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.budgets();
    return {
      amount: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      spent: all.reduce((total, one) => total + (one.spent?.amount ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.budgets().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BUDGET_PERIOD_OPTIONS = BUDGET_PERIOD_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
