import { Component, input } from '@angular/core';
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

import { BudgetLabel } from '../budget-label/budget-label';
import { BudgetTitlePipe } from '../budget-title-pipe';

/** One budget on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-budget-print-sheet',
  imports: [
    BudgetLabel,
    BudgetTitlePipe,
    DatePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './budget-print-sheet.html',
  styleUrl: './budget-print-sheet.scss',
})
export class BudgetPrintSheet {
  readonly budget = input.required<Budget>();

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
