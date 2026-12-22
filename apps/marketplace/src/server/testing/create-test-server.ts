import { onTestFinished } from 'vitest';
import { SourceDefinition } from '@marketplace/core/sources/data-access';
import { SourceRoutes } from '@marketplace/core/sources/util';
import { createServer } from '../create-server';
import { Client } from './client';
import { MemorySource } from './memory-source';
import { Name, createAccounts } from './people';

/** Whatever the `testing` libraries of the entities make. */
type Thing = { readonly id: string };

export interface TestServerOptions {
  /** What there is, by kind: `{ listing: [sneaker] }`. */
  readonly items?: Readonly<Record<string, readonly Thing[]>>;
  /** More of it, from another system called `feed`. */
  readonly feed?: Readonly<Record<string, readonly Thing[]>>;
  /** Sources that aren't about items, such as `search`. */
  readonly services?: Readonly<Record<string, unknown>>;
  readonly sources?: SourceRoutes;
}

/** The real server with two small markets, and data that a test can see through. */
export async function createTestServer(options: TestServerOptions = {}) {
  const { items = {}, feed = {}, services = {}, sources } = options;
  const definitionsFor = (
    source: string,
    all: Readonly<Record<string, readonly Thing[]>>,
  ) =>
    Object.entries(all).map(([kind, some]) => {
      const memory = new MemorySource(
        source,
        some.map((one) => ({ ...one })),
      );
      return { source, kind, create: () => memory };
    });
  const authentication = createAccounts();
  const sourcesOf = new Map<string, readonly SourceDefinition[]>();
  const app = createServer({
    markets: ['sneakers', 'homes'].map((market) => ({
      description: `Made up ${market}`,
      preset: { name: 'clean shop', about: '', configuration: {} },
      configuration: {
        market,
        name: market,
        modules: ['purchase/bag'],
        texts: { Bag: 'Basket' },
      },
      sources,
    })),
    sourcesFor: ({ market }) => {
      const definitions = [
        ...definitionsFor('demo', items),
        ...definitionsFor('feed', feed),
        ...Object.entries({ authentication, ...services }).map(
          ([kind, service]) => ({
            source: 'demo',
            kind,
            create: () => service,
          }),
        ),
      ];
      sourcesOf.set(market, definitions);
      return definitions;
    },
  });
  onTestFinished(() => app.close());
  await app.ready();

  return {
    app,
    visitor: () => new Client(app, { 'x-market': 'sneakers' }),
    signedIn: async (name: Name) => {
      const client = new Client(app, { 'x-market': 'sneakers' });
      await client.signIn(`${name}@example.com`);
      return client;
    },
    source: (source: string, kind: string) =>
      sourcesOf
        .get('sneakers')
        ?.find((one) => one.source === source && one.kind === kind)
        ?.create() as MemorySource,
  };
}
