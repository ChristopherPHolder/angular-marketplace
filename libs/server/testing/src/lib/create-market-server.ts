import { Layer } from 'effect';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { SourceRoutes } from '@marketplace/core/sources/util';
import { MarketDefinition } from '@marketplace/server/markets';
import {
  InMarket,
  Markets,
  OpenMarketOptions,
  ChangeChecks,
  EntityChanges,
} from '@marketplace/server/open-market';
import {
  FromVisitor,
  Person,
  SESSION_COOKIE,
  SessionLimits,
  Sessions,
} from '@marketplace/server/session';
import { SourceDefinition } from '@marketplace/server/sources';
import { KeptData } from '@marketplace/server/storage';
import { Client, HttpServices, serve } from '@marketplace/server/http/testing';
import { MemorySource } from './memory-source';
import { Name, people } from './people';

/** Whatever the `testing` libraries of the entities make. */
type Thing = { readonly id: string };

export interface MarketServerOptions {
  /** What there is, by kind: `{ listing: [sneaker] }`. */
  readonly items?: Readonly<Record<string, readonly Thing[]>>;
  /** More of it, from another system called `feed`. */
  readonly feed?: Readonly<Record<string, readonly Thing[]>>;
  /** Sources that aren't about items, such as `search`. */
  readonly services?: Readonly<Record<string, unknown>>;
  readonly sources?: SourceRoutes;
  /** What comes with a module, where a test is about that. */
  readonly expandModules?: OpenMarketOptions['expandModules'];
  /** How both markets do things, by domain. */
  readonly rules?: MarketConfiguration['rules'];
  readonly sessions?: SessionLimits;
}

/** What the real server shares between its parts. */
export type MarketServices =
  | KeptData
  | Sessions
  | FromVisitor
  | Markets
  | InMarket
  | EntityChanges
  | ChangeChecks;

/**
 * Some routes on a small server with two markets, `sneakers` and `homes`. It
 * has the sessions, checks and errors of the real one, and data that a test can
 * see through.
 */
export async function createMarketServer<Own = never>(
  routes: Layer.Layer<Own, never, MarketServices | HttpServices>,
  { expandModules = (chosen) => chosen, ...options }: MarketServerOptions = {},
) {
  const { sourcesFor, source } = memorySources(options);
  const server = await serve(
    routes,
    Layer.mergeAll(
      FromVisitor.layer,
      InMarket.layer,
      EntityChanges.layer,
      ChangeChecks.layer,
    ).pipe(
      Layer.provideMerge(
        Layer.mergeAll(
          Sessions.layer(options.sessions),
          Markets.layer({
            definitions: madeUpMarkets(options.sources, [], options.rules),
            sourcesFor,
            expandModules,
          }),
        ),
      ),
      Layer.provideMerge(KeptData.layerMemory),
    ),
  );

  /** Has a page open, so it has the token that comes with one. */
  const visitor = () => {
    const client = new Client(server, { 'x-market': 'sneakers' });
    // The server only compares it with what the page sends back.
    client.cookies['XSRF-TOKEN'] = 'token';
    return client;
  };
  return {
    ...server,
    /** One of the markets, to publish something or to look inside. */
    market: async (name = 'sneakers') => {
      const market = await server.run(
        Markets.use((markets) => markets.find(name)),
      );
      if (!market) throw new Error(`There is no market ${name}`);
      return market;
    },
    visitor,
    signedIn: async (name: Name) => {
      const client = visitor();
      const person: Person = people[name];
      const { token } = await server.run(
        Sessions.use((sessions) => sessions.open(person, 'sneakers')),
      );
      client.cookies[SESSION_COOKIE] = token;
      return client;
    },
    source,
  };
}

/** Two small markets that differ in nothing but their name. */
export const madeUpMarkets = (
  sources?: SourceRoutes,
  modules: readonly string[] = [],
  rules?: MarketConfiguration['rules'],
): MarketDefinition[] =>
  ['sneakers', 'homes'].map((market) => ({
    description: `Made up ${market}`,
    preset: { name: 'clean shop', about: '', configuration: {} },
    configuration: {
      market,
      name: market,
      modules: ['purchase/bag', ...modules],
      texts: { Bag: 'Basket' },
      ...(rules && { rules }),
    },
    sources,
  }));

/** Each market has its own, so what somebody changes in one stays there. */
export function memorySources({
  items = {},
  feed = {},
  services = {},
}: Pick<MarketServerOptions, 'items' | 'feed' | 'services'>) {
  const definitions = new Map<string, readonly SourceDefinition[]>();
  const sourcesFor: OpenMarketOptions['sourcesFor'] = ({ market }) => {
    const all = [
      ...definitionsOf('demo', items),
      ...definitionsOf('feed', feed),
      ...Object.entries(services).map(([kind, service]) => ({
        source: 'demo',
        kind,
        create: () => service,
      })),
    ];
    definitions.set(market, all);
    return all;
  };
  return {
    sourcesFor,
    /** What a system of `sneakers` has, to change it or to take it down. */
    source: (source: string, kind: string) =>
      definitions
        .get('sneakers')
        ?.find((one) => one.source === source && one.kind === kind)
        ?.create() as MemorySource,
  };
}

const definitionsOf = (
  source: string,
  all: Readonly<Record<string, readonly Thing[]>>,
): readonly SourceDefinition[] =>
  Object.entries(all).map(([kind, some]) => {
    const memory = new MemorySource(
      source,
      some.map((one) => ({ ...one })),
    );
    return { source, kind, create: () => memory };
  });
