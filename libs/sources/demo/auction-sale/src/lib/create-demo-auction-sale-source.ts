import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  AUCTION_SALE_KIND,
  AuctionSale,
  AuctionSaleDraft,
  auctionSaleProblem,
} from '@marketplace/entities/auction-sale/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeAuctionSales } from './make-auction-sales';

/** Auctions that live in memory. What people change stays until the server stops. */
export function createDemoAuctionSaleSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<AuctionSale, AuctionSaleDraft> {
  const demo = connection.market(market);

  const settle = (item: AuctionSale): AuctionSale => item;
  const table = demo.tableOf(AUCTION_SALE_KIND, makeAuctionSales, settle);

  return demoSource<AuctionSale, AuctionSaleDraft, AuctionSale>({
    kind: AUCTION_SALE_KIND,
    table,
    begin: (draft, id) => ({
      status: 'planned',
      lots: 0,
      total: demo.money(0),
      ...draft,
      id,
    }),
    settle,
    problem: (after) => auctionSaleProblem(after),
  });
}
