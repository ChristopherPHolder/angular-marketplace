import { Component, inject } from '@angular/core';
import { OffersStore } from '@marketplace/catalog-ops/offers/data-access';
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
import { LISTING_PER_OPTIONS } from '@marketplace/entities/listing/model';
import {
  ListingLabel,
  ListingTitlePipe,
} from '@marketplace/entities/listing/ui';
import {
  OutOfStockOffersOptions,
  readOutOfStockOffersOptions,
} from '../out-of-stock-offers-options';

/** Offers without stock. */
@Component({
  selector: 'catalog-ops-out-of-stock-offers-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    ListingLabel,
    ListingTitlePipe,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './out-of-stock-offers-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !listings.value().items.length))`,
  },
})
export class OutOfStockOffersWidget {
  private readonly widget = injectWidget<OutOfStockOffersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(OffersStore);
  protected readonly options = readOutOfStockOffersOptions(this.widget.options);
  protected readonly listings = this.store.list(() => ({
    sort: 'quantity',
    filters: { status: 'sold' },
    pageSize: this.options.count,
  }));
  protected readonly perOptions = LISTING_PER_OPTIONS;
}
