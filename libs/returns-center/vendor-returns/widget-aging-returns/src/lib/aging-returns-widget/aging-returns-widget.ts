import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { VendorReturnsStore } from '@marketplace/returns-center/vendor-returns/data-access';
import {
  AgingReturnsOptions,
  readAgingReturnsOptions,
} from '../aging-returns-options';

/** Parcels to vendors that have waited long. */
@Component({
  selector: 'returns-center-aging-returns-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    ShipmentRow,
    TextPipe,
  ],
  templateUrl: './aging-returns-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((shipments.hasValue() && !shipments.value().items.length))`,
  },
})
export class AgingReturnsWidget {
  private readonly widget = injectWidget<AgingReturnsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VendorReturnsStore);
  protected readonly options = readAgingReturnsOptions(this.widget.options);
  protected readonly shipments = this.store.shipments(() => ({
    sort: 'sentAt',
    filters: { status: 'delayed' },
    pageSize: this.options.count,
  }));
}
