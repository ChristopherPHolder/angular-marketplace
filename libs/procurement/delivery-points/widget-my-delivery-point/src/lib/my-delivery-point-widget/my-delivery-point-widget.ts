import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AddressCard } from '@marketplace/entities/address/ui';
import { DeliveryPointsStore } from '@marketplace/procurement/delivery-points/data-access';
import {
  MyDeliveryPointOptions,
  readMyDeliveryPointOptions,
} from '../my-delivery-point-options';

/** Where deliveries go unless somebody says otherwise. */
@Component({
  selector: 'procurement-my-delivery-point-widget',
  imports: [
    AddressCard,
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './my-delivery-point-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((addresses.hasValue() && !addresses.value().items.length))`,
  },
})
export class MyDeliveryPointWidget {
  private readonly widget = injectWidget<MyDeliveryPointOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DeliveryPointsStore);
  private readonly session = inject(Session);
  protected readonly options = readMyDeliveryPointOptions(this.widget.options);
  protected readonly addresses = this.store.list(() => ({
    sort: 'label',
    filters: { userId: this.session.user()?.id ?? '' },
    pageSize: this.options.count,
  }));
}
