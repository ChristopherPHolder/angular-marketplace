import fastify, { FastifyPluginAsync } from 'fastify';
import { onTestFinished } from 'vitest';
import { SourceRoutes } from '@marketplace/core/sources/util';
import { sendError } from '@marketplace/server/http';
import {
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
}

/**
 * Some routes on a small server with two markets, `sneakers` and `homes`. It
 * has the sessions, checks and errors of the real one, and data that a test can
 * see through.
 */
export async function createMarketServer(
  routes: FastifyPluginAsync,
  { prefix = '/markets/:market', ...options }: MarketServerOptions = {},
) {
  const app = fastify({ ajv: { customOptions: { allowUnionTypes: true } } });
  const sessions = new SessionStore();
  const { sourcesFor, source } = memorySources(options);
  const markets = new Map(
    ['sneakers', 'homes'].map((name) => [
      name,
      openMarket(
        {
          description: `Made up ${name}`,
          preset: { name: 'clean shop', about: '', configuration: {} },
          configuration: { market: name, name },
          sources: options.sources,
        },
        { sourcesFor, expandModules: (chosen) => chosen, log: app.log },
      ),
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
      await api.register(routes);
    },
    { prefix: `/api${prefix}` },
  );
  onTestFinished(() => app.close());
  await app.ready();

  const visitor = () => new Client(app, { 'x-market': 'sneakers' });
  return {
    app,
    markets,
    visitor,
    signedIn: async (name: Name) => {
      const client = visitor();
      const person: Person = people[name];
      const { id } = sessions.open(person, 'sneakers');
      client.cookies[SESSION_COOKIE] = id;
      // The server only compares it with what the page sends back.
      client.cookies['XSRF-TOKEN'] = 'token';
      return client;
    },
    source,
  };
}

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
