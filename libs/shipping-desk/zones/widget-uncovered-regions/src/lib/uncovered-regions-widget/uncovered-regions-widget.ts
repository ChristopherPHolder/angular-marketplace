import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  DeliveryAreaLabel,
  DeliveryAreaTitlePipe,
} from '@marketplace/entities/delivery-area/ui';
import { ZonesStore } from '@marketplace/shipping-desk/zones/data-access';
import {
  UncoveredRegionsOptions,
  readUncoveredRegionsOptions,
} from '../uncovered-regions-options';

/** Areas where delivery is paused. */
@Component({
  selector: 'shipping-desk-uncovered-regions-widget',
  imports: [
    DeliveryAreaLabel,
    DeliveryAreaTitlePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './uncovered-regions-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((deliveryAreas.hasValue() && !deliveryAreas.value().items.length))`,
  },
})
export class UncoveredRegionsWidget {
  private readonly widget = injectWidget<UncoveredRegionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ZonesStore);
  protected readonly options = readUncoveredRegionsOptions(this.widget.options);
  protected readonly deliveryAreas = this.store.list(() => ({
    sort: 'leadDays',
    filters: { status: 'paused' },
    pageSize: this.options.count,
  }));
}
