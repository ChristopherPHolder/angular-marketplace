import {
  DestroyRef,
  ResourceRef,
  Service,
  inject,
  untracked,
} from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { LiveChanges } from '@marketplace/core/realtime/util';
import {
  BidLoader,
  BidRepository,
} from '@marketplace/entities/bid/data-access';
import { Bid, BidDraft } from '@marketplace/entities/bid/model';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** Bidding until the time is up. */
@Service()
export class AuctionsStore extends KindStore<Bid, BidDraft> {
  protected readonly domain = 'purchase/auctions';
  protected readonly loader = inject(BidLoader);
  protected readonly repository = inject(BidRepository);
  protected override readonly moves = ['withdrawn'] as const;
  protected override readonly hears = ['auction.won', 'auction.lost'];
  protected override readonly tells = [
    {
      on: 'create',
      when: 'outbid',
      topic: 'auction.outbid',
      text: 'Somebody bid more than you for {what}',
      value: 'listingName',
      tone: 'warning',
    },
  ] as const;
  private readonly listingsLoader = inject(ListingLoader);
  private readonly changes = inject(LiveChanges);

  /** Loads again when somebody bids, too. */
  override list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Bid> | undefined> {
    const found = super.list(request);
    const stop = this.changes.listen(
      ({ kind, listingId }) =>
        kind === 'bid' &&
        [undefined, listingId].includes(
          untracked(request)?.filters?.['listingId'],
        ),
      () => found.reload(),
    );
    inject(DestroyRef).onDestroy(stop);
    return found;
  }

  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.listingsLoader.list(request);
  }

  /** Those somebody bid on. */
  lots(
    ids: () => readonly string[] | undefined,
  ): ResourceRef<readonly Listing[] | undefined> {
    return this.listingsLoader.some(ids);
  }

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.listingsLoader.one(id);
  }
}
