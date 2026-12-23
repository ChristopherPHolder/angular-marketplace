import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { PackingStore } from '@marketplace/warehouse/packing/data-access';
import {
  PackedTodayOptions,
  readPackedTodayOptions,
} from '../packed-today-options';

/** Parcels that are packed and still here. */
@Component({
  selector: 'warehouse-packed-today-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, ShipmentRow, TextPipe],
  templateUrl: './packed-today-widget.html',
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
export class PackedTodayWidget {
  private readonly widget = injectWidget<PackedTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PackingStore);
  protected readonly options = readPackedTodayOptions(this.widget.options);
  protected readonly shipments = this.store.shipments(() => ({
    sort: '-sentAt',
    filters: { status: 'preparing' },
    pageSize: this.options.count,
  }));
}
