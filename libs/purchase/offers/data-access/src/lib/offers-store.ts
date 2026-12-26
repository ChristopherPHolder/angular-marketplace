import {
  DestroyRef,
  ResourceRef,
  Service,
  inject,
  untracked,
} from '@angular/core';
import { reloadOn } from '@marketplace/core/api/util';
import { KindStore, oneOf } from '@marketplace/core/kinds/data-access';
import { Offer, OfferDraft } from '@marketplace/entities/offer/model';
import {
  OfferLoader,
  OfferRepository,
} from '@marketplace/entities/offer/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';

/** Agreeing on a price. */
@Service()
export class OffersStore extends KindStore<Offer, OfferDraft> {
  protected readonly domain = 'purchase/offers';
  protected readonly loader = inject(OfferLoader);
  protected readonly repository = inject(OfferRepository);
  protected override readonly moves = [
    'countered',
    'accepted',
    'declined',
    'withdrawn',
  ] as const;
  protected override readonly always = { side: 'buying' } as const;
  protected override readonly hears = [
    'offer.accepted',
    'offer.countered',
    'offer.declined',
  ];
  protected override readonly tells = [
    {
      on: 'create',
      topic: 'offer.received',
      text: 'The seller has your offer for {what}',
      value: 'listingName',
    },
  ] as const;
  private readonly listingLoader = inject(ListingLoader);
  readonly listing = oneOf(ListingLoader);

  /**
   * Loads again when the other side answers. Whoever looks at it sees that, so
   * nothing else has to tell them.
   */
  override one(id: () => string | undefined): ResourceRef<Offer | undefined> {
    const stop = this.notifier.keepQuiet(
      ({ topic, about }) =>
        !!about && this.hears.includes(topic) && about === untracked(id),
    );
    inject(DestroyRef).onDestroy(stop);
    return reloadOn(super.one(id), () => {
      for (const topic of this.hears) this.notifier.about(topic)();
    });
  }

  /** Those somebody made an offer for. */
  listings(
    ids: () => readonly string[] | undefined,
  ): ResourceRef<readonly Listing[] | undefined> {
    return this.listingLoader.some(ids);
  }
}
