import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Budget } from '@marketplace/entities/budget/model';

/** The numbers of all budgets together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-budget-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './budget-figures.html',
  styleUrl: './budget-figures.scss',
})
export class BudgetFigures {
  readonly budgets = input.required<readonly Budget[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly amount = computed(() =>
    this.figure(
      this.budgets().map((one) => one.amount?.amount),
      this.budgets().find((one) => one.amount)?.amount?.currency,
    ),
  );
  protected readonly spent = computed(() =>
    this.figure(
      this.budgets().map((one) => one.spent?.amount),
      this.budgets().find((one) => one.spent)?.spent?.currency,
    ),
  );
  protected readonly warnAt = computed(() =>
    this.figure(
      this.budgets().map((one) => one.warnAt),
      undefined,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency: currency ?? 'EUR',
    };
  }
}
