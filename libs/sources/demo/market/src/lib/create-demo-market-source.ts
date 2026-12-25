import { DataSource } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Market,
  MARKET_KIND,
  MarketDraft,
} from '@marketplace/entities/market/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { MarketRecord, makeMarkets } from './make-markets';

/** Markets that live in memory. What people change stays until the server stops. */
export function createDemoMarketSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Market, MarketDraft> {
  const demo = connection.market(market);

  const settle = (item: MarketRecord): Market => ({
    ...item,
    clientName: demo.nameOf('client', item.clientId),
    publishedAt:
      item.publishedAt ?? (item.status === 'live' ? demo.at(0) : undefined),
  });
  const table = demo.tableOf(MARKET_KIND, makeMarkets, settle);

  return demoSource<Market, MarketDraft, MarketRecord>({
    kind: MARKET_KIND,
    table,
    begin: (draft, id) => ({
      status: 'draft',
      listings: 0,
      version: 1,
      ...draft,
      id,
    }),
    settle,
  });
}
