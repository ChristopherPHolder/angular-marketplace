import { Component, computed, inject, signal } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { highestBid, lowestNextBid } from '@marketplace/entities/bid/model';
import { isAuctionRunning } from '@marketplace/entities/listing/model';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import { Money } from '@marketplace/toolkit/money';
import { BidBoxLive } from '../bid-box-live/bid-box-live';
import { BidBoxOptions, readBidBoxOptions } from '../bid-box-options';
import { BidBoxSealed } from '../bid-box-sealed/bid-box-sealed';
import { BidBoxSimple } from '../bid-box-simple/bid-box-simple';
import { BidBoxSkeleton } from '../bid-box-skeleton/bid-box-skeleton';

/** Where the bidding stands, and a field to go higher. */
@Component({
  selector: 'purchase-bid-box-widget',
  imports: [
    Alert,
    BidBoxLive,
    BidBoxSealed,
    BidBoxSimple,
    BidBoxSkeleton,
    EmptyState,
    ErrorMessage,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './bid-box-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (listing.hasValue() && listing.value().saleMode !== 'auction'))`,
  },
})
export class BidBoxWidget {
  private readonly widget = injectWidget<BidBoxOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AuctionsStore);
  private readonly actions = inject(Actions);
  private readonly session = inject(Session);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'simple';
  protected readonly options = readBidBoxOptions(this.widget.options);
  protected readonly listing = this.store.listing(() => this.listingId);
  private readonly bids = this.store.list(() =>
    this.listingId
      ? { filters: { listingId: this.listingId }, sort: '-amount', pageSize: 5 }
      : undefined,
  );
  protected readonly latest = computed(() =>
    this.bids.hasValue() ? (this.bids.value()?.items ?? []) : [],
  );
  protected readonly count = computed(() =>
    Math.max(
      this.listing.value()?.bids ?? 0,
      this.bids.hasValue() ? (this.bids.value()?.total ?? 0) : 0,
    ),
  );
  /** The listing says what it stands at, unless somebody bid since then. */
  protected readonly current = computed((): Money => {
    const price = this.listing.value()?.price ?? { amount: 0, currency: 'EUR' };
    const highest = highestBid(this.latest())?.amount;
    return highest && highest.amount > price.amount ? highest : price;
  });
  protected readonly least = computed(() =>
    this.count() ? lowestNextBid(this.current()) : this.current(),
  );
  protected readonly isRunning = computed(() => {
    const listing = this.listing.value();
    return listing !== undefined && isAuctionRunning(listing);
  });
  protected readonly bidding = new Attempt();
  protected readonly mine = signal<Money | undefined>(undefined);

  protected async place(amount: number): Promise<void> {
    const user = this.session.user();
    if (!user) return this.actions.run({ name: 'sign-in.start', params: {} });
    const bid = { amount, currency: this.current().currency };
    const isIn = await this.bidding.run(() =>
      this.store.bid({
        listingId: this.listingId ?? '',
        bidderId: user.id,
        amount: bid,
      }),
    );
    if (isIn) this.mine.set(bid);
  }
}
