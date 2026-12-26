import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Offer, OfferDraft } from '@marketplace/entities/offer/model';
import {
  OfferLoader,
  OfferRepository,
} from '@marketplace/entities/offer/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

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
  protected override readonly hears = ['offer.accepted'];
  protected override readonly tells = [
    {
      on: 'create',
      topic: 'offer.received',
      text: 'The seller has your offer for {what}',
      value: 'listingName',
    },
  ] as const;
  readonly listings = moreOf(ListingLoader);
  readonly listing = oneOf(ListingLoader);
}
