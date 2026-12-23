import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Budget } from '@marketplace/entities/budget/model';

import { BudgetDetailPanel } from '../budget-detail-panel/budget-detail-panel';
import { BudgetPrintSheet } from '../budget-print-sheet/budget-print-sheet';
import { BudgetQuickEdit } from '../budget-quick-edit/budget-quick-edit';
import { BudgetActivity } from '../budget-activity/budget-activity';
import { BudgetFlow } from '../budget-flow/budget-flow';

/** More ways to look at one budget. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-budget-inspector',
  imports: [
    BudgetActivity,
    BudgetDetailPanel,
    BudgetFlow,
    BudgetPrintSheet,
    BudgetQuickEdit,
    TextPipe,
  ],
  templateUrl: './budget-inspector.html',
  styleUrl: './budget-inspector.scss',
})
export class BudgetInspector {
  readonly budget = input.required<Budget>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Budget>>();

  protected readonly way = signal('');
}
