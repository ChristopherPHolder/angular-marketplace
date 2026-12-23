import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { NotificationCard } from '@marketplace/entities/notification/ui';
import { RenewalsDeskStore } from '@marketplace/insurance/renewals-desk/data-access';
import {
  PriceComplaintsOptions,
  readPriceComplaintsOptions,
} from '../price-complaints-options';

/** Messages about the price of renewal. */
@Component({
  selector: 'insurance-price-complaints-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    NotificationCard,
    TextPipe,
  ],
  templateUrl: './price-complaints-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((notifications.hasValue() && !notifications.value().items.length))`,
  },
})
export class PriceComplaintsWidget {
  private readonly widget = injectWidget<PriceComplaintsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RenewalsDeskStore);
  protected readonly options = readPriceComplaintsOptions(this.widget.options);
  protected readonly notifications = this.store.notifications(() => ({
    sort: '-sentAt',
    filters: { status: 'unread' },
    pageSize: this.options.count,
  }));
}
