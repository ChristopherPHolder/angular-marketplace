import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { SHIPMENT_DIRECTION_OPTIONS } from '@marketplace/entities/shipment/model';
import {
  ShipmentLabel,
  ShipmentTitlePipe,
} from '@marketplace/entities/shipment/ui';
import { IncomingStore } from '@marketplace/quality/incoming/data-access';
import {
  BatchesWaitingOptions,
  readBatchesWaitingOptions,
} from '../batches-waiting-options';

/** Deliveries that are on their way. */
@Component({
  selector: 'quality-batches-waiting-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    ShipmentLabel,
    ShipmentTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './batches-waiting-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((shipments.hasValue() && !shipments.value().items.length))`,
  },
})
export class BatchesWaitingWidget {
  private readonly widget = injectWidget<BatchesWaitingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(IncomingStore);
  protected readonly options = readBatchesWaitingOptions(this.widget.options);
  protected readonly shipments = this.store.list(() => ({
    sort: 'expectedAt',
    filters: { status: 'sent' },
    pageSize: this.options.count,
  }));
  protected readonly directionOptions = SHIPMENT_DIRECTION_OPTIONS;
}
