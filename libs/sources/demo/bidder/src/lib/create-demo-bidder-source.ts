import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { BidderSource } from '@marketplace/entities/bidder/contract';
import {
  Bidder,
  BidderDraft,
  canBidderBecome,
  bidderTitle,
  selectBidders,
  bidderProblem,
} from '@marketplace/entities/bidder/model';

import { BidderRecord, makeBidders } from './make-bidders';

/** Bidders that live in memory. What people change stays until the server stops. */
export function createDemoBidderSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): BidderSource {
  const demo = connection.market(market);

  const settle = (item: BidderRecord): Bidder => ({
    ...item,
    userName: demo.nameOf('user', item.userId),
    saleName: demo.nameOf('auction-sale', item.saleId),
  });
  const table = demo.table<Bidder>('bidder', bidderTitle, (start, chance) =>
    makeBidders(start, chance).map(settle),
  );

  return demoSource<Bidder, BidderDraft, BidderRecord>({
    label: 'bidder',
    table,
    select: selectBidders,
    begin: (draft, id) => ({
      status: 'registered',
      bids: 0,
      won: 0,
      registeredAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canBidderBecome,
    problem: (after) => bidderProblem(after),
  });
}
