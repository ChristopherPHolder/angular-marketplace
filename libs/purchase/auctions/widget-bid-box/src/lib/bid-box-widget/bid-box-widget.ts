import { Component, computed, inject, signal } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { Attempt } from '@marketplace/core/errors/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { highestBid, lowestNextBid } from '@marketplace/entities/bid/model';
import { isAuctionRunning } from '@marketplace/entities/listing/model';
import { ListingDelivery } from '@marketplace/entities/listing/ui';
import { AuctionsStore } from '@marketplace/purchase/auctions/data-access';
import { Money } from '@marketplace/toolkit/money';
import { BidBoxLive } from '../bid-box-live/bid-box-live';
import { BidBoxOptions, readBidBoxOptions } from '../bid-box-options';
import { BidBoxSealed } from '../bid-box-sealed/bid-box-sealed';
import { BidBoxSimple } from '../bid-box-simple/bid-box-simple';

/** Where the bidding stands, and a field to go higher. */
@Component({
  selector: 'purchase-bid-box-widget',
  imports: [
    Alert,
    BidBoxLive,
    BidBoxSealed,
    BidBoxSimple,
    Button,
    ListingDelivery,
    MoneyPipe,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './bid-box-widget.html',
  styles: `
    :host {
      display: block;
    }
    entity-listing-delivery {
      margin-block-start: calc(var(--space) * 4);
    }
    ds-alert {
      margin-block-start: calc(var(--space) * 3);
    }
    .won p {
      margin: var(--space) 0 calc(var(--space) * 3);
    }
    .outbid {
      animation: nudges calc(var(--motion) * 2.5) var(--ease-out);
    }
    @keyframes nudges {
      25% {
        translate: -6px 0;
      }
      60% {
        translate: 5px 0;
      }
    }
  `,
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
  protected readonly ownId = computed(() => this.session.user()?.id);
  private readonly isSecret = computed(
    () => this.design === 'sealed' && this.isRunning(),
  );
  /** Also what somebody bid yesterday, or on their phone. */
  private readonly ownBids = this.store.list(() => {
    const [listingId, bidderId] = [this.listingId, this.ownId()];
    // Bids that stay secret say nothing about each other.
    return listingId && bidderId && !this.isSecret()
      ? { filters: { listingId, bidderId }, sort: '-placedAt', pageSize: 1 }
      : undefined;
  });
  protected readonly ownBid = computed(() =>
    this.ownBids.hasValue()
      ? highestBid(this.ownBids.value()?.items ?? [])
      : undefined,
  );
  protected readonly ownStatus = computed(() => this.ownBid()?.status);
  protected readonly canPay = computed(() =>
    this.actions.isAvailable('checkout.start'),
  );
  protected readonly own = computed((): Money | undefined => {
    const mine = this.mine();
    const known = this.ownBid()?.amount;
    return (mine?.amount ?? 0) >= (known?.amount ?? 0) ? mine : known;
  });
  protected readonly isBeaten = computed(() => {
    const [own, highest] = [this.own(), highestBid(this.latest())];
    if (!own || !highest || this.design === 'sealed') return false;
    return (
      highest.amount.amount > own.amount ||
      (highest.amount.amount === own.amount &&
        highest.bidderId !== this.ownId())
    );
  });

  protected pay(): void {
    const params = { bidId: this.ownBid()?.id ?? '' };
    void this.actions.run({ name: 'checkout.start', params });
  }

  protected async place(amount: number): Promise<void> {
    const user = this.session.user();
    if (!user) return this.actions.run({ name: 'sign-in.start', params: {} });
    const bid = { amount, currency: this.current().currency };
    const isIn = await this.bidding.run(() =>
      this.store.add({
        listingId: this.listingId ?? '',
        bidderId: user.id,
        amount: bid,
      }),
    );
    if (isIn) this.mine.set(bid);
  }
}
