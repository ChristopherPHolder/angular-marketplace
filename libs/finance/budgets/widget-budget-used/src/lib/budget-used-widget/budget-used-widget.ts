import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BudgetRow } from '@marketplace/entities/budget/ui';
import { BudgetsStore } from '@marketplace/finance/budgets/data-access';
import {
  BudgetUsedOptions,
  readBudgetUsedOptions,
} from '../budget-used-options';

/** The budgets, and how far they are used. */
@Component({
  selector: 'finance-budget-used-widget',
  imports: [
    Arrangement,
    BudgetRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './budget-used-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((budgets.hasValue() && !budgets.value().items.length))`,
  },
})
export class BudgetUsedWidget {
  private readonly widget = injectWidget<BudgetUsedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BudgetsStore);
  protected readonly options = readBudgetUsedOptions(this.widget.options);
  protected readonly budgets = this.store.list(() => ({
    pageSize: this.options.count,
  }));
}
