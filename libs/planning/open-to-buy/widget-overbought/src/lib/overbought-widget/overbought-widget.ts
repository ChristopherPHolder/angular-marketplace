import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BudgetRow } from '@marketplace/entities/budget/ui';
import { OpenToBuyStore } from '@marketplace/planning/open-to-buy/data-access';
import {
  OverboughtOptions,
  readOverboughtOptions,
} from '../overbought-options';

/** The budgets with the most spent. */
@Component({
  selector: 'planning-overbought-widget',
  imports: [
    Arrangement,
    BudgetRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './overbought-widget.html',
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
export class OverboughtWidget {
  private readonly widget = injectWidget<OverboughtOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OpenToBuyStore);
  protected readonly options = readOverboughtOptions(this.widget.options);
  protected readonly budgets = this.store.list(() => ({
    sort: '-spent',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
