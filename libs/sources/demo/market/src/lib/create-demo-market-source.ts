import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { MarketSource } from '@marketplace/entities/market/contract';
import {
  Market,
  MarketDraft,
  canMarketBecome,
  marketTitle,
  selectMarkets,
} from '@marketplace/entities/market/model';

import { MarketRecord, makeMarkets } from './make-markets';

/** Markets that live in memory. What people change stays until the server stops. */
export function createDemoMarketSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): MarketSource {
  const demo = connection.market(market);

  const settle = (item: MarketRecord): Market => ({
    ...item,
    clientName: demo.nameOf('client', item.clientId),
    publishedAt:
      item.publishedAt ?? (item.status === 'live' ? demo.at(0) : undefined),
  });
  const table = demo.table<Market>('market', marketTitle, (start, chance) =>
    makeMarkets(start, chance).map(settle),
  );

  return demoSource<Market, MarketDraft, MarketRecord>({
    label: 'market',
    table,
    select: selectMarkets,
    begin: (draft, id) => ({
      status: 'draft',
      listings: 0,
      version: 1,
      ...draft,
      id,
    }),
    settle,

    canBecome: canMarketBecome,
  });
}
