import {
  MarketServerOptions,
  Name,
  createAccounts,
  madeUpMarkets,
  memorySources,
} from '@marketplace/server/testing';
import { Answering, Client } from '@marketplace/server/http/testing';
import { MarketplaceOptions } from '../create-server';
import { startServer } from './start-server';

export interface TestServerOptions
  extends Pick<MarketServerOptions, 'items' | 'feed' | 'services' | 'sources'> {
  /** What both markets have besides a bag. */
  readonly modules?: readonly string[];
}

/** The real server with two small markets, and data that a test can see through. */
export async function createTestServer(
  { services, sources, modules, ...things }: TestServerOptions = {},
  start: (
    options: MarketplaceOptions,
  ) => Promise<Answering & { close(): Promise<void> }> = startServer,
) {
  const authentication = createAccounts();
  const { sourcesFor, source } = memorySources({
    ...things,
    services: { authentication, ...services },
  });
  const { fetch, close } = await start({
    markets: madeUpMarkets(sources, modules),
    sourcesFor,
  });
  const visitor = () => new Client({ fetch }, { 'x-market': 'sneakers' });
  return {
    fetch,
    close,
    visitor,
    signedIn: async (name: Name) => {
      const client = visitor();
      await client.signIn(`${name}@example.com`);
      return client;
    },
    source,
  };
}
