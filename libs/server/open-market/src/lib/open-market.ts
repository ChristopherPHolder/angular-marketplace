import {
  MarketConfiguration,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { SourceDefinition } from '@marketplace/server/sources';
import { SourceRoutes } from '@marketplace/core/sources/util';
import { FastifyBaseLogger } from 'fastify';
import { Storage, memoryStorage } from '@marketplace/toolkit/storage';
import { AuditLog } from './audit-log';
import { MarketData } from './market-data';
import { History } from './history';
import { ExpandModules, MarketVersions } from '@marketplace/server/versions';
import { MarketDefinition } from '@marketplace/server/markets';

/** Makes the adapters of one market. Each of them knows its currency and catalog. */
export type SourcesFor = (
  market: MarketConfiguration,
) => readonly SourceDefinition[];

export interface OpenMarketOptions {
  readonly sourcesFor: SourcesFor;
  /** With everything the chosen modules need. */
  readonly expandModules: ExpandModules;
  readonly log: FastifyBaseLogger;
  /** Where history and published versions are kept. */
  readonly storage?: Storage;
}

/** A market that is running on this server. */
export interface OpenMarket {
  readonly definition: MarketDefinition;
  /** What visitors see now. The studio can change it while the server runs. */
  readonly configuration: MarketConfiguration;
  readonly versions: MarketVersions;
  readonly data: MarketData;
  /** What happened to its things, and what people wrote about them. */
  readonly history: History;
  /** What the people who run it did. */
  readonly audit: AuditLog;
}

export function openMarket(
  definition: MarketDefinition,
  {
    sourcesFor,
    expandModules,
    log,
    storage = memoryStorage(),
  }: OpenMarketOptions,
): OpenMarket {
  const configuration = mergeConfiguration(
    definition.preset.configuration,
    definition.configuration,
  );
  const kept = <T>(what: string) =>
    storage.records<T>(`${configuration.market}/${what}`);
  const versions = new MarketVersions(
    configuration,
    expandModules,
    undefined,
    kept('versions'),
  );
  const { published } = versions;
  const sources = sourcesFor(published);
  const routes = routesFor(sources, definition.sources);
  const data = new MarketData(sources, routes, (error, where) =>
    log.warn(error, `${published.market}: ${where}`),
  );
  const history = new History(kept('history'));
  return {
    definition,
    data,
    versions,
    history,
    audit: new AuditLog(history, {
      lines: kept('audit'),
      looks: kept('account-looks'),
    }),
    get configuration() {
      return versions.published;
    },
  };
}

/** `demo` answers for everything a market doesn't say anything about. */
function routesFor(
  sources: readonly SourceDefinition[],
  chosen: SourceRoutes = {},
): SourceRoutes {
  const fromDemo = sources
    .filter(({ source }) => source === 'demo')
    .map(({ kind }) => [kind, [{ use: 'demo' }]]);
  return { ...Object.fromEntries(fromDemo), ...chosen };
}
