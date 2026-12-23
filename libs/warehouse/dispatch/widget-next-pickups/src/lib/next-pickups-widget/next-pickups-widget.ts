import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { DispatchStore } from '@marketplace/warehouse/dispatch/data-access';
import {
  NextPickupsOptions,
  readNextPickupsOptions,
} from '../next-pickups-options';

/** What the carriers take next, by when it should arrive. */
@Component({
  selector: 'warehouse-next-pickups-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    ShipmentRow,
    TextPipe,
  ],
  templateUrl: './next-pickups-widget.html',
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
export class NextPickupsWidget {
  private readonly widget = injectWidget<NextPickupsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DispatchStore);
  protected readonly options = readNextPickupsOptions(this.widget.options);
  protected readonly shipments = this.store.list(() => ({
    sort: 'expectedAt',
    filters: { status: 'preparing' },
    pageSize: this.options.count,
  }));
}
