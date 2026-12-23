import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ShipmentRow } from '@marketplace/entities/shipment/ui';
import { IncomingStore } from '@marketplace/quality/incoming/data-access';
import { HoldAreaOptions, readHoldAreaOptions } from '../hold-area-options';

/** Deliveries that were sent back. */
@Component({
  selector: 'quality-hold-area-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    ShipmentRow,
    TextPipe,
  ],
  templateUrl: './hold-area-widget.html',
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
export class HoldAreaWidget {
  private readonly widget = injectWidget<HoldAreaOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(IncomingStore);
  protected readonly options = readHoldAreaOptions(this.widget.options);
  protected readonly shipments = this.store.list(() => ({
    sort: '-sentAt',
    filters: { status: 'returned' },
    pageSize: this.options.count,
  }));
}
