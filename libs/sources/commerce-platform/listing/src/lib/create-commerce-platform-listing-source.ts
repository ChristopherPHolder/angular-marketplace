import { providerSource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Listing,
  LISTING_KIND,
  ListingDraft,
} from '@marketplace/entities/listing/model';
import {
  CommercePlatformConnection,
  toOwnId,
} from '@marketplace/sources/commerce-platform/connection';
import { fromListing, toListing } from './to-listing';

/** Listings from the shop system. */
export function createCommercePlatformListingSource(
  market: MarketConfiguration,
  connection: CommercePlatformConnection,
): DataSource<Listing, ListingDraft> {
  return providerSource({
    kind: LISTING_KIND,
    account: connection.account(market),
    resource: 'products',
    toOwnId,
    toOurs: toListing,
    toTheirs: fromListing,
  });
}
