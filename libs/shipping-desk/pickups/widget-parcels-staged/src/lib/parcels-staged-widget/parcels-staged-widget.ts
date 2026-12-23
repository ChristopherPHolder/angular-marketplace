import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { PickupsStore } from '@marketplace/shipping-desk/pickups/data-access';
import {
  ParcelsStagedOptions,
  readParcelsStagedOptions,
} from '../parcels-staged-options';

/** Parcels waiting at the door. */
@Component({
  selector: 'shipping-desk-parcels-staged-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, ShipmentRow, TextPipe],
  templateUrl: './parcels-staged-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((shipments.hasValue() && !shipments.value().items.length))`,
  },
})
export class ParcelsStagedWidget {
  private readonly widget = injectWidget<ParcelsStagedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PickupsStore);
  protected readonly options = readParcelsStagedOptions(this.widget.options);
  protected readonly shipments = this.store.shipments(() => ({
    sort: 'expectedAt',
    filters: { status: 'preparing' },
    pageSize: this.options.count,
  }));
}
