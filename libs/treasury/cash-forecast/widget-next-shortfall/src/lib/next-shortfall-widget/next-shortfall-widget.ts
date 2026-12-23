import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PlanRow } from '@marketplace/entities/plan/ui';
import { CashForecastStore } from '@marketplace/treasury/cash-forecast/data-access';
import {
  NextShortfallOptions,
  readNextShortfallOptions,
} from '../next-shortfall-options';

/** Forecasts that are still being worked out. */
@Component({
  selector: 'treasury-next-shortfall-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, PlanRow, TextPipe],
  templateUrl: './next-shortfall-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((plans.hasValue() && !plans.value().items.length))`,
  },
})
export class NextShortfallWidget {
  private readonly widget = injectWidget<NextShortfallOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CashForecastStore);
  protected readonly options = readNextShortfallOptions(this.widget.options);
  protected readonly plans = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
