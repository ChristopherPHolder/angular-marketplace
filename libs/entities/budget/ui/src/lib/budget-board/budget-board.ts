import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  BUDGET_PERIOD_OPTIONS,
  BUDGET_STATUSES,
  Budget,
} from '@marketplace/entities/budget/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BudgetTitlePipe } from '../budget-title-pipe';

/** Budgets in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-budget-board',
  imports: [
    BudgetTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './budget-board.html',
  styleUrl: './budget-board.scss',
})
export class BudgetBoard {
  readonly budgets = input.required<readonly Budget[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    BUDGET_STATUSES.map((status) => {
      const all = this.budgets().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    }),
  );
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
}
