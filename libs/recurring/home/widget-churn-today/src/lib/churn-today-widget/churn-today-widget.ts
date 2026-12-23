import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SubscriptionRow } from '@marketplace/entities/subscription/ui';
import { HomeStore } from '@marketplace/recurring/home/data-access';
import {
  ChurnTodayOptions,
  readChurnTodayOptions,
} from '../churn-today-options';

/** Subscriptions that ended. */
@Component({
  selector: 'recurring-churn-today-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SubscriptionRow,
    TextPipe,
  ],
  templateUrl: './churn-today-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((subscriptions.hasValue() && !subscriptions.value().items.length))`,
  },
})
export class ChurnTodayWidget {
  private readonly widget = injectWidget<ChurnTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readChurnTodayOptions(this.widget.options);
  protected readonly subscriptions = this.store.list(() => ({
    sort: '-startedAt',
    filters: { status: 'cancelled' },
    pageSize: this.options.count,
  }));
}
