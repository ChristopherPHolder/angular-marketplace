import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Seller,
  SELLER_KIND,
  SellerDraft,
} from '@marketplace/entities/seller/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { SellerRecord, makeSellers } from './make-sellers';

/** Sellers that live in memory. What people change stays until the server stops. */
export function createDemoSellerSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Seller, SellerDraft> {
  const demo = connection.market(market);

  const settle = (item: SellerRecord): Seller => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
    addressName: item.addressId
      ? demo.nameOf('address', item.addressId)
      : undefined,
  });
  const table = demo.tableOf(SELLER_KIND, makeSellers, settle);

  return demoSource<Seller, SellerDraft, SellerRecord>({
    kind: SELLER_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'pending',
      rating: 0,
      reviews: 0,
      sales: 0,
      answersWithin: 24,
      verified: false,
      joinedAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
