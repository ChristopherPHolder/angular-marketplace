import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Offer, OfferDraft } from '@marketplace/entities/offer/model';
import {
  OfferLoader,
  OfferRepository,
} from '@marketplace/entities/offer/data-access';
import { ListingLoader } from '@marketplace/entities/listing/data-access';

/** What buyers would pay. */
@Service()
export class OffersReceivedStore extends KindStore<Offer, OfferDraft> {
  protected readonly domain = 'selling/offers-received';
  protected readonly loader = inject(OfferLoader);
  protected readonly repository = inject(OfferRepository);
  protected override readonly moves = [
    'accepted',
    'countered',
    'declined',
  ] as const;
  protected override readonly always = { side: 'selling' } as const;
  protected override readonly hears = ['offer.received'];
  protected override readonly tells = [
    {
      on: 'accepted',
      topic: 'offer.accepted',
      text: 'You accepted the offer for {what}. The buyer has two days to pay.',
      value: 'listingName',
      tone: 'success',
    },
  ] as const;
  readonly listings = moreOf(ListingLoader, { side: 'selling' });
  readonly listing = oneOf(ListingLoader);
}
