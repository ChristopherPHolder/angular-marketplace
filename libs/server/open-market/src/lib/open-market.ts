import { DateTime, Effect } from 'effect';
import {
  MarketConfiguration,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { SourceDefinition } from '@marketplace/server/sources';
import { SourceRoutes } from '@marketplace/core/sources/util';
import { AuditLog, makeAuditLog } from './audit-log';
import { MarketData, makeMarketData } from './market-data';
import { History, makeHistory } from './history';
import {
  ExpandModules,
  MarketVersions,
  makeMarketVersions,
} from '@marketplace/server/versions';
import { MarketDefinition } from '@marketplace/server/markets';
import { KeptData } from '@marketplace/server/storage';

/** Makes the adapters of one market. Each of them knows its currency and catalog. */
export type SourcesFor = (
  market: MarketConfiguration,
) => readonly SourceDefinition[];

export interface OpenMarketOptions {
  readonly sourcesFor: SourcesFor;
  /** With everything the chosen modules need. */
  readonly expandModules: ExpandModules;
}

/** A market that is running on this server. */
export interface OpenMarket {
  /** Its address, which never changes: `sneakers`. */
  readonly name: string;
  readonly definition: MarketDefinition;
  /** What visitors see now. The studio can change it while the server runs. */
  readonly configuration: Effect.Effect<MarketConfiguration>;
  readonly versions: MarketVersions;
  readonly data: MarketData;
  /** What happened to its things, and what people wrote about them. */
  readonly history: History;
  /** What the people who run it did. */
  readonly audit: AuditLog;
  /** Whether visitors get in. One that is being set up is only for its staff. */
  readonly isOpen: Effect.Effect<boolean>;
  /** From now on it is for everybody. Opening it twice changes nothing. */
  readonly open: Effect.Effect<void>;
}

/** History and published versions are kept, so they are there after a restart. */
export const openMarket = Effect.fn('openMarket')(function* (
  definition: MarketDefinition,
  { sourcesFor, expandModules }: OpenMarketOptions,
) {
  const storage = yield* KeptData;
  const configuration = mergeConfiguration(
    definition.preset.configuration,
    definition.configuration,
  );
  const { market: name } = configuration;
  const kept = <T>(what: string) => storage.records<T>(`${name}/${what}`);
  const versions = yield* makeMarketVersions(configuration, {
    expandModules,
    saved: kept('versions'),
  });
  const sources = sourcesFor(yield* versions.published);
  const data = yield* makeMarketData(
    sources,
    routesFor(sources, definition.sources),
  );
  const history = yield* makeHistory(kept('history'));
  const audit = yield* makeAuditLog(history, {
    lines: kept('audit'),
    looks: kept('account-looks'),
  });
  const opening = kept<{ readonly at: string }>('opening');
  const isOpen = Effect.sync(
    () => !definition.startsClosed || opening.get(OPENED) !== undefined,
  );
  return {
    name,
    definition,
    configuration: versions.published,
    versions,
    data,
    history,
    audit,
    isOpen,
    open: Effect.gen(function* () {
      if (yield* isOpen) return;
      opening.set(OPENED, { at: DateTime.formatIso(yield* DateTime.now) });
    }),
  } satisfies OpenMarket as OpenMarket;
});

const OPENED = 'opened';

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
