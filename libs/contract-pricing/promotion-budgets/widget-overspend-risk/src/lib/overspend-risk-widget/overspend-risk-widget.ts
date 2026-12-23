import { Component, inject } from '@angular/core';
import { PromotionBudgetsStore } from '@marketplace/contract-pricing/promotion-budgets/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BudgetRow } from '@marketplace/entities/budget/ui';
import {
  OverspendRiskOptions,
  readOverspendRiskOptions,
} from '../overspend-risk-options';

/** The budgets with the most spent. */
@Component({
  selector: 'contract-pricing-overspend-risk-widget',
  imports: [
    Arrangement,
    BudgetRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './overspend-risk-widget.html',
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
export class OverspendRiskWidget {
  private readonly widget = injectWidget<OverspendRiskOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PromotionBudgetsStore);
  protected readonly options = readOverspendRiskOptions(this.widget.options);
  protected readonly budgets = this.store.list(() => ({
    sort: '-spent',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
