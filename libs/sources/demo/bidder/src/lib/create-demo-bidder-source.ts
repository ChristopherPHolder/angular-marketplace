import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Bidder,
  BIDDER_KIND,
  BidderDraft,
  bidderProblem,
} from '@marketplace/entities/bidder/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { BidderRecord, makeBidders } from './make-bidders';

/** Bidders that live in memory. What people change stays until the server stops. */
export function createDemoBidderSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Bidder, BidderDraft> {
  const demo = connection.market(market);

  const settle = (item: BidderRecord): Bidder => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
    saleName: demo.nameOf('auction-sale', item.saleId),
  });
  const table = demo.tableOf(BIDDER_KIND, makeBidders, settle);

  return demoSource<Bidder, BidderDraft, BidderRecord>({
    kind: BIDDER_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'registered',
      bids: 0,
      won: 0,
      registeredAt: now,
      ...draft,
      id,
    }),
    settle,
    problem: (after) => bidderProblem(after),
  });
}
