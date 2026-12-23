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

export interface TestServerOptions
  extends Pick<MarketServerOptions, 'items' | 'feed' | 'services' | 'sources'> {
  /** What both markets have besides a bag. */
  readonly modules?: readonly string[];
}

/** The real server with two small markets, and data that a test can see through. */
export async function createTestServer({
  services,
  sources,
  modules,
  ...things
}: TestServerOptions = {}) {
  const authentication = createAccounts();
  const { sourcesFor, source } = memorySources({
    ...things,
    services: { authentication, ...services },
  });
  const app = createServer({
    markets: madeUpMarkets(sources, modules),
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
