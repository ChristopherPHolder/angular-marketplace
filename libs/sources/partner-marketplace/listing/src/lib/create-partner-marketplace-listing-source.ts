import { readOnlySource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Listing,
  LISTING_KIND,
  ListingDraft,
} from '@marketplace/entities/listing/model';
import {
  PartnerMarketplaceConnection,
  toOwnId,
} from '@marketplace/sources/partner-marketplace/connection';
import { toListing } from './to-listing';

/** Listings from the partner marketplace. Only its own sellers can change something there. */
export function createPartnerMarketplaceListingSource(
  market: MarketConfiguration,
  connection: PartnerMarketplaceConnection,
): DataSource<Listing, ListingDraft> {
  return readOnlySource({
    kind: LISTING_KIND,
    account: connection.account(market),
    resource: 'ads',
    toOwnId,
    toOurs: toListing,
  });
}
