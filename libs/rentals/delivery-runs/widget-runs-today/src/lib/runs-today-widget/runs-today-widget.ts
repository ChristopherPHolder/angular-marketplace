import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RouteRow } from '@marketplace/entities/route/ui';
import { DeliveryRunsStore } from '@marketplace/rentals/delivery-runs/data-access';
import { RunsTodayOptions, readRunsTodayOptions } from '../runs-today-options';

/** Delivery runs and when they start. */
@Component({
  selector: 'rentals-runs-today-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RouteRow,
    TextPipe,
  ],
  templateUrl: './runs-today-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((routes.hasValue() && !routes.value().items.length))`,
  },
})
export class RunsTodayWidget {
  private readonly widget = injectWidget<RunsTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DeliveryRunsStore);
  protected readonly options = readRunsTodayOptions(this.widget.options);
  protected readonly routes = this.store.list(() => ({
    sort: 'startsAt',
    filters: { status: 'planned' },
    pageSize: this.options.count,
  }));
}
