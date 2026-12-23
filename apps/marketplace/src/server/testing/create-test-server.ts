import { onTestFinished } from 'vitest';
import {
  Client,
  MarketServerOptions,
  Name,
  createAccounts,
  memorySources,
} from '@marketplace/server/testing';
import { createServer } from '../create-server';

export type TestServerOptions = Omit<MarketServerOptions, 'prefix'>;

/** The real server with two small markets, and data that a test can see through. */
export async function createTestServer({
  services,
  sources,
  ...things
}: TestServerOptions = {}) {
  const authentication = createAccounts();
  const { sourcesFor, source } = memorySources({
    ...things,
    services: { authentication, ...services },
  });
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
    sourcesFor,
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
    source,
  };
}
