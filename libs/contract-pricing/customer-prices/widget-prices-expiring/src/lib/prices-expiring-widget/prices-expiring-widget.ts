import { Component, inject } from '@angular/core';
import { CustomerPricesStore } from '@marketplace/contract-pricing/customer-prices/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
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
  PriceListLabel,
  PriceListTitlePipe,
} from '@marketplace/entities/price-list/ui';
import {
  PricesExpiringOptions,
  readPricesExpiringOptions,
} from '../prices-expiring-options';

/** Agreed prices to renew, the soonest first. */
@Component({
  selector: 'contract-pricing-prices-expiring-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    PriceListLabel,
    PriceListTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './prices-expiring-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((priceLists.hasValue() && !priceLists.value().items.length))`,
  },
})
export class PricesExpiringWidget {
  private readonly widget = injectWidget<PricesExpiringOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CustomerPricesStore);
  protected readonly options = readPricesExpiringOptions(this.widget.options);
  protected readonly priceLists = this.store.list(() => ({
    sort: 'validUntil',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
