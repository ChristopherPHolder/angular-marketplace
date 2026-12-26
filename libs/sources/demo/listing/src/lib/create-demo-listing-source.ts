import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Listing,
  LISTING_KIND,
  ListingDraft,
} from '@marketplace/entities/listing/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ListingRecord, makeListings } from './make-listings';

/** Listings that live in memory. What people change stays until the server stops. */
export function createDemoListingSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Listing, ListingDraft> {
  const demo = connection.market(market);

  const settle = (item: ListingRecord): Listing => ({
    ...item,
    sellerName: demo.nameOf('seller', item.sellerId),
    categoryName: demo.nameOf('category', item.categoryId),
  });
  const table = demo.tableOf(LISTING_KIND, makeListings, settle);

  return demoSource<Listing, ListingDraft, ListingRecord>({
    kind: LISTING_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'draft',
      reviews: 0,
      views: 0,
      favorites: 0,
      bids: 0,
      sponsored: false,
      publishedAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
