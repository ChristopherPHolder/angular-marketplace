import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Budget } from '@marketplace/entities/budget/model';

import { BudgetBoard } from '../budget-board/budget-board';
import { BudgetMonth } from '../budget-month/budget-month';
import { BudgetTimeline } from '../budget-timeline/budget-timeline';
import { BudgetComparison } from '../budget-comparison/budget-comparison';
import { BudgetBreakdown } from '../budget-breakdown/budget-breakdown';
import { BudgetFigures } from '../budget-figures/budget-figures';
import { BudgetListSheet } from '../budget-list-sheet/budget-list-sheet';
import { BudgetBulk } from '../budget-bulk/budget-bulk';

/** The budgets of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-budget-ways',
  imports: [
    BudgetBoard,
    BudgetBreakdown,
    BudgetBulk,
    BudgetComparison,
    BudgetFigures,
    BudgetListSheet,
    BudgetMonth,
    BudgetTimeline,
    TextPipe,
  ],
  templateUrl: './budget-ways.html',
  styleUrl: './budget-ways.scss',
})
export class BudgetWays {
  readonly budgets = input.required<readonly Budget[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Budget['status'];
  }>();

  protected readonly way = signal('list');
}
