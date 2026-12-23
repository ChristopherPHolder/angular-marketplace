import { onTestFinished } from 'vitest';
import {
  Client,
  MarketServerOptions,
  Name,
  createAccounts,
  madeUpMarkets,
  memorySources,
} from '@marketplace/server/testing';
import { createServer } from '../create-server';

export type TestServerOptions = Pick<
  MarketServerOptions,
  'items' | 'feed' | 'services' | 'sources'
>;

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
    markets: madeUpMarkets(sources),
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
