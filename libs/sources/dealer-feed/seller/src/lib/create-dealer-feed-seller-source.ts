import { readOnlySource } from '@marketplace/core/sources/util';
import type { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Seller,
  SELLER_KIND,
  SellerDraft,
} from '@marketplace/entities/seller/model';
import {
  DealerFeedConnection,
  toOwnId,
} from '@marketplace/sources/dealer-feed/connection';
import { toSeller } from './to-seller';

/** Sellers from the dealer feed. */
export function createDealerFeedSellerSource(
  market: MarketConfiguration,
  connection: DealerFeedConnection,
): DataSource<Seller, SellerDraft> {
  return readOnlySource({
    kind: SELLER_KIND,
    account: connection.account(market),
    resource: 'dealers',
    toOwnId,
    toOurs: toSeller,
  });
}
