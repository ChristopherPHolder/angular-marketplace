import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { AuctionSaleSource } from '@marketplace/entities/auction-sale/contract';
import {
  AuctionSale,
  AuctionSaleDraft,
  canAuctionSaleBecome,
  auctionSaleTitle,
  selectAuctionSales,
  auctionSaleProblem,
} from '@marketplace/entities/auction-sale/model';

import { makeAuctionSales } from './make-auction-sales';

/** Auctions that live in memory. What people change stays until the server stops. */
export function createDemoAuctionSaleSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): AuctionSaleSource {
  const demo = connection.market(market);

  const settle = (item: AuctionSale): AuctionSale => item;
  const table = demo.table<AuctionSale>(
    'auction-sale',
    auctionSaleTitle,
    (start, chance) => makeAuctionSales(start, chance).map(settle),
  );

  return demoSource<AuctionSale, AuctionSaleDraft, AuctionSale>({
    label: 'auction',
    table,
    select: selectAuctionSales,
    begin: (draft, id) => ({
      status: 'planned',
      lots: 0,
      total: demo.money(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canAuctionSaleBecome,
    problem: (after) => auctionSaleProblem(after),
  });
}
