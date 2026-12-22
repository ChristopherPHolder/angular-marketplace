import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { SellerSource } from '@marketplace/entities/seller/contract';
import {
  Seller,
  SellerDraft,
  canSellerBecome,
  sellerTitle,
  selectSellers,
} from '@marketplace/entities/seller/model';

import { SellerRecord, makeSellers } from './make-sellers';

/** Sellers that live in memory. What people change stays until the server stops. */
export function createDemoSellerSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): SellerSource {
  const demo = connection.market(market);

  const settle = (item: SellerRecord): Seller => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
    addressName: item.addressId
      ? demo.nameOf('address', item.addressId)
      : undefined,
  });
  const table = demo.table<Seller>('seller', sellerTitle, (start, chance) =>
    makeSellers(start, chance).map(settle),
  );

  return demoSource<Seller, SellerDraft, SellerRecord>({
    label: 'seller',
    table,
    select: selectSellers,
    begin: (draft, id) => ({
      status: 'pending',
      rating: 0,
      reviews: 0,
      sales: 0,
      answersWithin: 24,
      verified: false,
      joinedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canSellerBecome,
  });
}
