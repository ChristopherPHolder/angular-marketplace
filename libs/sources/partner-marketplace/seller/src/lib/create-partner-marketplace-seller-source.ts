import { readOnlySource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Seller,
  SELLER_KIND,
  SellerDraft,
} from '@marketplace/entities/seller/model';
import {
  PartnerMarketplaceConnection,
  toOwnId,
} from '@marketplace/sources/partner-marketplace/connection';
import { toSeller } from './to-seller';

/** Sellers from the partner marketplace. */
export function createPartnerMarketplaceSellerSource(
  market: MarketConfiguration,
  connection: PartnerMarketplaceConnection,
): DataSource<Seller, SellerDraft> {
  return readOnlySource({
    kind: SELLER_KIND,
    account: connection.account(market),
    resource: 'shops',
    toOwnId,
    toOurs: toSeller,
  });
}
