import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ListingSource } from '@marketplace/entities/listing/contract';
import {
  Listing,
  ListingDraft,
  canListingBecome,
  listingTitle,
  selectListings,
} from '@marketplace/entities/listing/model';

import { ListingRecord, makeListings } from './make-listings';

/** Listings that live in memory. What people change stays until the server stops. */
export function createDemoListingSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ListingSource {
  const demo = connection.market(market);

  const settle = (item: ListingRecord): Listing => ({
    ...item,
    sellerName: demo.nameOf('seller', item.sellerId),
    categoryName: demo.nameOf('category', item.categoryId),
  });
  const table = demo.table<Listing>('listing', listingTitle, (start, chance) =>
    makeListings(start, chance).map(settle),
  );

  return demoSource<Listing, ListingDraft, ListingRecord>({
    label: 'listing',
    table,
    select: selectListings,
    begin: (draft, id) => ({
      status: 'draft',
      reviews: 0,
      views: 0,
      favorites: 0,
      bids: 0,
      sponsored: false,
      publishedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canListingBecome,
  });
}
