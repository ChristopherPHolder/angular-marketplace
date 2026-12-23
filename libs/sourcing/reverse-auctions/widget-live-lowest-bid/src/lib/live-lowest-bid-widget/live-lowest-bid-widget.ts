import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { BidLabel, BidTitlePipe } from '@marketplace/entities/bid/ui';
import { ReverseAuctionsStore } from '@marketplace/sourcing/reverse-auctions/data-access';
import {
  LiveLowestBidOptions,
  readLiveLowestBidOptions,
} from '../live-lowest-bid-options';

/** The bids that lead, lowest amounts first. */
@Component({
  selector: 'sourcing-live-lowest-bid-widget',
  imports: [
    BidLabel,
    BidTitlePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './live-lowest-bid-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((bids.hasValue() && !bids.value().items.length))`,
  },
})
export class LiveLowestBidWidget {
  private readonly widget = injectWidget<LiveLowestBidOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReverseAuctionsStore);
  protected readonly options = readLiveLowestBidOptions(this.widget.options);
  protected readonly bids = this.store.bids(() => ({
    sort: 'amount',
    filters: { status: 'leading' },
    pageSize: this.options.count,
  }));
}
