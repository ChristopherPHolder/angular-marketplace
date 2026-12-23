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
import { ReceivingStore } from '@marketplace/returns-center/receiving/data-access';
import {
  UnmatchedParcelsOptions,
  readUnmatchedParcelsOptions,
} from '../unmatched-parcels-options';

/** Parcels that need to be matched to a return. */
@Component({
  selector: 'returns-center-unmatched-parcels-widget',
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
  templateUrl: './unmatched-parcels-widget.html',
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
export class UnmatchedParcelsWidget {
  private readonly widget = injectWidget<UnmatchedParcelsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReceivingStore);
  protected readonly options = readUnmatchedParcelsOptions(this.widget.options);
  protected readonly shipments = this.store.list(() => ({
    sort: '-sentAt',
    filters: { status: 'lost' },
    pageSize: this.options.count,
  }));
  protected readonly directionOptions = SHIPMENT_DIRECTION_OPTIONS;
}
