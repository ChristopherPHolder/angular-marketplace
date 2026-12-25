import { Component, effect, inject, signal } from '@angular/core';
import { KindCard, KindRow } from '@marketplace/core/kinds/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Bid, BID_KIND } from '@marketplace/entities/bid/model';
import { BID_VIEWS } from '@marketplace/entities/bid/ui';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import {
  BidHistoryOptions,
  readBidHistoryOptions,
} from '../bid-history-options';

/** Who bid what, the highest first. Or what comes in just now, in all auctions. */
@Component({
  selector: 'purchase-bid-history-widget',
  imports: [Arrangement, Each, KindCard, KindRow, TextPipe, WidgetFrame],
  templateUrl: './bid-history-widget.html',
  styles: `
    :host {
      display: block;
    }
    .comes {
      animation: comes calc(var(--motion) * 3) var(--ease-out);
    }
    @keyframes comes {
      from {
        background: color-mix(in srgb, var(--color-success) 22%, transparent);
        opacity: 0;
        translate: 0 -1.5rem;
      }
    }
  `,
})
export class BidHistoryWidget {
  protected readonly bidViews = BID_VIEWS;
  protected readonly bidKind = BID_KIND;
  private readonly widget = injectWidget<BidHistoryOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AuctionsStore);
  private readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readBidHistoryOptions(this.widget.options);
  protected readonly bids = this.store.list(() => ({
    sort: this.options.show === 'latest' ? '-placedAt' : '-amount',
    filters: { ...(this.listingId && { listingId: this.listingId }) },
    pageSize: this.options.count,
  }));
  /** From somewhere else to the lot, and from the lot to all about one bid. */
  protected linkOf({ id, listingId }: Bid): string {
    return this.listingId
      ? `purchase/auctions/${id}`
      : `listing/details/${listingId}`;
  }

  /** What is there from the start doesn't come in. */
  protected readonly isShown = signal(false);

  constructor() {
    effect((onCleanup) => {
      if (!this.bids.hasValue()) return;
      const shown = setTimeout(() => this.isShown.set(true));
      onCleanup(() => clearTimeout(shown));
    });
  }
}
