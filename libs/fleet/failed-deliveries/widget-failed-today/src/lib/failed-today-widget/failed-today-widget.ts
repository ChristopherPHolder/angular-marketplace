import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { FailedDeliveriesStore } from '@marketplace/fleet/failed-deliveries/data-access';
import {
  FailedTodayOptions,
  readFailedTodayOptions,
} from '../failed-today-options';

/** Parcels that came back without reaching anybody. */
@Component({
  selector: 'fleet-failed-today-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    ShipmentRow,
    TextPipe,
  ],
  templateUrl: './failed-today-widget.html',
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
export class FailedTodayWidget {
  private readonly widget = injectWidget<FailedTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FailedDeliveriesStore);
  protected readonly options = readFailedTodayOptions(this.widget.options);
  protected readonly shipments = this.store.list(() => ({
    sort: '-sentAt',
    filters: { status: 'returned' },
    pageSize: this.options.count,
  }));
}
