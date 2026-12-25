import fastify, { FastifyInstance } from 'fastify';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { onTestFinished } from 'vitest';
import { SourceRoutes } from '@marketplace/core/sources/util';
import { sendError } from '@marketplace/server/http';
import { MarketDefinition } from '@marketplace/server/markets';
import {
  OpenMarket,
  OpenMarketOptions,
  knowMarkets,
  marketInAddress,
  openMarket,
} from '@marketplace/server/open-market';
import {
  Person,
  SESSION_COOKIE,
  SessionStore,
  knowVisitors,
} from '@marketplace/server/session';
import { SourceDefinition } from '@marketplace/server/sources';
import { Client } from './client';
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
  /** Where the routes are, below `/api`. */
  readonly prefix?: string;
  /** What comes with a module, where a test is about that. */
  readonly expandModules?: OpenMarketOptions['expandModules'];
  /** How both markets do things, by domain. */
  readonly rules?: MarketConfiguration['rules'];
}

/** What the real server shares between its parts. */
export interface MarketServerContext {
  readonly sessions: SessionStore;
  readonly markets: Map<string, OpenMarket>;
  /** Makes another market run. */
  readonly start: (definition: MarketDefinition) => OpenMarket;
}

/**
 * Some routes on a small server with two markets, `sneakers` and `homes`. It
 * has the sessions, checks and errors of the real one, and data that a test can
 * see through.
 */
export async function createMarketServer(
  routes: (
    app: FastifyInstance,
    context: MarketServerContext,
  ) => PromiseLike<unknown>,
  {
    prefix = '/markets/:market',
    expandModules = (chosen) => chosen,
    ...options
  }: MarketServerOptions = {},
) {
  const app = fastify({ ajv: { customOptions: { allowUnionTypes: true } } });
  const sessions = new SessionStore();
  const { sourcesFor, source } = memorySources(options);
  const start = (definition: MarketDefinition) =>
    openMarket(definition, { sourcesFor, expandModules, log: app.log });
  const markets = new Map(
    madeUpMarkets(options.sources, [], options.rules).map((one) => [
      one.configuration.market,
      start(one),
    ]),
  );
  app.setErrorHandler(sendError);
  await knowVisitors(app, sessions);
  knowMarkets(app, markets);
  await app.register(
    async (api) => {
      if (prefix.includes(':market')) {
        api.addHook('onRequest', marketInAddress(markets));
      }
      await routes(api, { sessions, markets, start });
    },
    { prefix: `/api${prefix}` },
  );
  onTestFinished(() => app.close());
  await app.ready();

  /** Has a page open, so it has the token that comes with one. */
  const visitor = () => {
    const client = new Client(app, { 'x-market': 'sneakers' });
    // The server only compares it with what the page sends back.
    client.cookies['XSRF-TOKEN'] = 'token';
    return client;
  };
  return {
    app,
    /** They run on it, to publish something or to look inside. */
    markets,
    visitor,
    signedIn: async (name: Name) => {
      const client = visitor();
      const person: Person = people[name];
      const { token: id } = sessions.open(person, 'sneakers');
      client.cookies[SESSION_COOKIE] = id;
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
      rules,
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
