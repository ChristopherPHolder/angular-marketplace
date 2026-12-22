import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { SourceConnectionSource } from '@marketplace/entities/source-connection/contract';
import {
  SourceConnection,
  SourceConnectionDraft,
  canSourceConnectionBecome,
  sourceConnectionTitle,
  selectSourceConnections,
} from '@marketplace/entities/source-connection/model';

import {
  SourceConnectionRecord,
  makeSourceConnections,
} from './make-source-connections';

/** Connected sources that live in memory. What people change stays until the server stops. */
export function createDemoSourceConnectionSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): SourceConnectionSource {
  const demo = connection.market(market);

  const settle = (item: SourceConnectionRecord): SourceConnection => ({
    ...item,
    marketName: demo.nameOf('market', item.marketId),
  });
  const table = demo.table<SourceConnection>(
    'source-connection',
    sourceConnectionTitle,
    (start, chance) => makeSourceConnections(start, chance).map(settle),
  );

  return demoSource<
    SourceConnection,
    SourceConnectionDraft,
    SourceConnectionRecord
  >({
    label: 'connected source',
    table,
    select: selectSourceConnections,
    begin: (draft, id) => ({
      status: 'setup',
      items: 0,
      successRate: 0,
      milliseconds: 0,
      ...draft,
      id,
    }),
    settle,

    canBecome: canSourceConnectionBecome,
  });
}
