import type { Listing, ListingLocation } from './listing';
import {
  LISTING_PER_OPTIONS,
  LISTING_SALE_MODE_OPTIONS,
  LISTING_STATUSES,
} from './listing-options';
import {
  coordinates,
  flag,
  listOf,
  moment,
  money,
  number,
  object,
  oneOf,
  picture,
  record,
  text,
} from './readers';

const readListingLocation = object<ListingLocation>(
  {
    city: text,
    country: text,
    coordinates: coordinates,
  },
  {},
);

const read = object<Listing>(
  {
    id: text,
    status: oneOf(LISTING_STATUSES),
    type: text,
    title: text,
    price: money,
    per: oneOf(LISTING_PER_OPTIONS),
    saleMode: oneOf(LISTING_SALE_MODE_OPTIONS),
    sellerId: text,
    sellerName: text,
    categoryId: text,
    categoryName: text,
    attributes: record,
    pictures: listOf(picture),
    location: readListingLocation,
    quantity: number,
    reviews: number,
    views: number,
    favorites: number,
    bids: number,
    sponsored: flag,
    publishedAt: moment,
  },
  {
    description: text,
    previousPrice: money,
    sellerLogo: picture,
    videoAddress: text,
    rating: number,
    endsAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readListing(value: unknown): Listing | undefined {
  return read(value);
}
