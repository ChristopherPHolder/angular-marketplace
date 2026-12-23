import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SubscriptionRow } from '@marketplace/entities/subscription/ui';
import { UsageStore } from '@marketplace/recurring/usage/data-access';
import {
  UnbilledUsageOptions,
  readUnbilledUsageOptions,
} from '../unbilled-usage-options';

/** Running subscriptions with the next bill coming first. */
@Component({
  selector: 'recurring-unbilled-usage-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SubscriptionRow,
    TextPipe,
  ],
  templateUrl: './unbilled-usage-widget.html',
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
export class UnbilledUsageWidget {
  private readonly widget = injectWidget<UnbilledUsageOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(UsageStore);
  protected readonly options = readUnbilledUsageOptions(this.widget.options);
  protected readonly subscriptions = this.store.list(() => ({
    sort: 'nextAt',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
