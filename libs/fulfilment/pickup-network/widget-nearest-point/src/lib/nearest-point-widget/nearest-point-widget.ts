import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AddressCard } from '@marketplace/entities/address/ui';
import { PickupNetworkStore } from '@marketplace/fulfilment/pickup-network/data-access';
import {
  NearestPointOptions,
  readNearestPointOptions,
} from '../nearest-point-options';

/** Places where parcels can be collected. */
@Component({
  selector: 'fulfilment-nearest-point-widget',
  imports: [
    AddressCard,
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './nearest-point-widget.html',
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
export class NearestPointWidget {
  private readonly widget = injectWidget<NearestPointOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PickupNetworkStore);
  protected readonly options = readNearestPointOptions(this.widget.options);
  protected readonly addresses = this.store.addresses(() => ({
    sort: 'city',
    pageSize: this.options.count,
  }));
}
