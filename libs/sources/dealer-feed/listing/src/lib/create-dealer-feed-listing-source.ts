import { readOnlySource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Listing,
  LISTING_KIND,
  ListingDraft,
} from '@marketplace/entities/listing/model';
import {
  DealerFeedConnection,
  toOwnId,
} from '@marketplace/sources/dealer-feed/connection';
import { toListing } from './to-listing';

/** Listings from the dealer feed. The file only goes one way: dealers change their stock at home. */
export function createDealerFeedListingSource(
  market: MarketConfiguration,
  connection: DealerFeedConnection,
): DataSource<Listing, ListingDraft> {
  return readOnlySource({
    kind: LISTING_KIND,
    account: connection.account(market),
    resource: 'stock',
    toOwnId,
    toOurs: toListing,
  });
}
