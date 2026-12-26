import { inject } from '@angular/core';
import { Texts } from '@marketplace/core/localization/util';
import type { Listing } from '@marketplace/entities/listing/model';
import { listingPriceText } from '../listing-price-pipe';
import type { CardPicture } from './card-picture';

/** Turns listings into pictures for a card, each with its price. */
export function injectCardPictures(): (
  listings: readonly Listing[],
) => readonly CardPicture[] {
  const texts = inject(Texts);
  return (listings) =>
    listings.map((listing) => ({
      id: listing.id,
      label: listing.title,
      note: listingPriceText(listing, texts),
      path: `listing/details/${listing.id}`,
      picture: listing.pictures[0],
    }));
}
