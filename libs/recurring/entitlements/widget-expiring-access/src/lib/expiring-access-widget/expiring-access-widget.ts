import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { SUBSCRIPTION_PERIOD_OPTIONS } from '@marketplace/entities/subscription/model';
import {
  SubscriptionLabel,
  SubscriptionTitlePipe,
} from '@marketplace/entities/subscription/ui';
import { EntitlementsStore } from '@marketplace/recurring/entitlements/data-access';
import {
  ExpiringAccessOptions,
  readExpiringAccessOptions,
} from '../expiring-access-options';

/** Whose access ends first. */
@Component({
  selector: 'recurring-expiring-access-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    SubscriptionLabel,
    SubscriptionTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './expiring-access-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((subscriptions.hasValue() && !subscriptions.value().items.length))`,
  },
})
export class ExpiringAccessWidget {
  private readonly widget = injectWidget<ExpiringAccessOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EntitlementsStore);
  protected readonly options = readExpiringAccessOptions(this.widget.options);
  protected readonly subscriptions = this.store.list(() => ({
    sort: 'nextAt',
    filters: { status: 'cancelled' },
    pageSize: this.options.count,
  }));
  protected readonly periodOptions = SUBSCRIPTION_PERIOD_OPTIONS;
}
