import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  SOURCE_CONNECTION_KIND,
  SourceConnection,
  SourceConnectionDraft,
} from '@marketplace/entities/source-connection/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import {
  SourceConnectionRecord,
  makeSourceConnections,
} from './make-source-connections';

/** Connected sources that live in memory. What people change stays until the server stops. */
export function createDemoSourceConnectionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<SourceConnection, SourceConnectionDraft> {
  const demo = connection.market(market);

  const settle = (item: SourceConnectionRecord): SourceConnection => ({
    ...item,
    marketName: demo.nameOf('market', item.marketId),
  });
  const table = demo.tableOf(
    SOURCE_CONNECTION_KIND,
    makeSourceConnections,
    settle,
  );

  return demoSource<
    SourceConnection,
    SourceConnectionDraft,
    SourceConnectionRecord
  >({
    kind: SOURCE_CONNECTION_KIND,
    table,
    begin: (draft, id) => ({
      status: 'setup',
      items: 0,
      successRate: 0,
      milliseconds: 0,
      ...draft,
      id,
    }),
    settle,
  });
}
