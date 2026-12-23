import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { BidCard, BidRow } from '@marketplace/entities/bid/ui';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import {
  BidHistoryOptions,
  readBidHistoryOptions,
} from '../bid-history-options';

/** Who bid what, the highest first. */
@Component({
  selector: 'purchase-bid-history-widget',
  imports: [
    Arrangement,
    BidCard,
    BidRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './bid-history-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((bids.hasValue() && !bids.value().items.length))`,
  },
})
export class BidHistoryWidget {
  private readonly widget = injectWidget<BidHistoryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AuctionsStore);
  private readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readBidHistoryOptions(this.widget.options);
  protected readonly bids = this.store.list(() => ({
    sort: '-amount',
    filters: { ...(this.listingId && { listingId: this.listingId }) },
    pageSize: this.options.count,
  }));
}
