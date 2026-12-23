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
import { LISTING_PER_OPTIONS } from '@marketplace/entities/listing/model';
import {
  ListingLabel,
  ListingTitlePipe,
} from '@marketplace/entities/listing/ui';
import { ListingQualityStore } from '@marketplace/seller-success/listing-quality/data-access';
import {
  WorstListingsOptions,
  readWorstListingsOptions,
} from '../worst-listings-options';

/** The ones seen least. */
@Component({
  selector: 'seller-success-worst-listings-widget',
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
  templateUrl: './worst-listings-widget.html',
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
export class WorstListingsWidget {
  private readonly widget = injectWidget<WorstListingsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ListingQualityStore);
  protected readonly options = readWorstListingsOptions(this.widget.options);
  protected readonly listings = this.store.list(() => ({
    sort: 'views',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
  protected readonly perOptions = LISTING_PER_OPTIONS;
}
