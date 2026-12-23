import { Component, input, signal } from '@angular/core';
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

/** Everything about one budget beside a list, in groups that fold. */
@Component({
  selector: 'entity-budget-detail-panel',
  imports: [BudgetTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './budget-detail-panel.html',
  styleUrl: './budget-detail-panel.scss',
})
export class BudgetDetailPanel {
  readonly budget = input.required<Budget>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly BUDGET_PERIOD_OPTIONS = BUDGET_PERIOD_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.budget().id);
    this.copied.set(true);
  }
}
