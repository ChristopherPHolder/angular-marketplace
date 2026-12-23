import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { EmissionsStore } from '@marketplace/sustainability/emissions/data-access';
import { DataGapsOptions, readDataGapsOptions } from '../data-gaps-options';

/** Deliveries that are still being prepared. */
@Component({
  selector: 'sustainability-data-gaps-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    ShipmentRow,
    TextPipe,
  ],
  templateUrl: './data-gaps-widget.html',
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
export class DataGapsWidget {
  private readonly widget = injectWidget<DataGapsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EmissionsStore);
  protected readonly options = readDataGapsOptions(this.widget.options);
  protected readonly shipments = this.store.shipments(() => ({
    sort: '-sentAt',
    filters: { status: 'preparing' },
    pageSize: this.options.count,
  }));
}
