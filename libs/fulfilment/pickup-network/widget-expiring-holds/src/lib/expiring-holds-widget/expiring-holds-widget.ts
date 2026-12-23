import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { StoreRow } from '@marketplace/entities/store/ui';
import { PickupNetworkStore } from '@marketplace/fulfilment/pickup-network/data-access';
import {
  ExpiringHoldsOptions,
  readExpiringHoldsOptions,
} from '../expiring-holds-options';

/** Places that will close soon. */
@Component({
  selector: 'fulfilment-expiring-holds-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    StoreRow,
    TextPipe,
  ],
  templateUrl: './expiring-holds-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((stores.hasValue() && !stores.value().items.length))`,
  },
})
export class ExpiringHoldsWidget {
  private readonly widget = injectWidget<ExpiringHoldsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PickupNetworkStore);
  protected readonly options = readExpiringHoldsOptions(this.widget.options);
  protected readonly stores = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'on-a-break' },
    pageSize: this.options.count,
  }));
}
