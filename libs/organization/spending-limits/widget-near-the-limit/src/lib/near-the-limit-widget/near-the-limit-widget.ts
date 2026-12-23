import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { BUDGET_PERIOD_OPTIONS } from '@marketplace/entities/budget/model';
import { BudgetLabel, BudgetTitlePipe } from '@marketplace/entities/budget/ui';
import { SpendingLimitsStore } from '@marketplace/organization/spending-limits/data-access';
import {
  NearTheLimitOptions,
  readNearTheLimitOptions,
} from '../near-the-limit-options';

/** Budgets to watch because much is spent. */
@Component({
  selector: 'organization-near-the-limit-widget',
  imports: [
    BudgetLabel,
    BudgetTitlePipe,
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './near-the-limit-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((budgets.hasValue() && !budgets.value().items.length))`,
  },
})
export class NearTheLimitWidget {
  private readonly widget = injectWidget<NearTheLimitOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SpendingLimitsStore);
  protected readonly options = readNearTheLimitOptions(this.widget.options);
  protected readonly budgets = this.store.list(() => ({
    sort: '-spent',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
  protected readonly periodOptions = BUDGET_PERIOD_OPTIONS;
}
