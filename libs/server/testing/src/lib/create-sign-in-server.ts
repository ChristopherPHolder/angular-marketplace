import { Layer } from 'effect';
import { MarketServices, createMarketServer } from './create-market-server';
import { Name, createAccounts } from './people';
import { HttpServices } from '@marketplace/server/http/testing';

/** The routes below `/session`, where people come in through the front door. */
export async function createSignInServer(
  routes: Layer.Layer<never, never, MarketServices | HttpServices>,
) {
  const server = await createMarketServer(routes, {
    services: { authentication: createAccounts() },
  });
  /** Without the token of a page: signing in gets one. */
  const visitor = () => {
    const client = server.visitor();
    delete client.cookies['XSRF-TOKEN'];
    return client;
  };
  return {
    ...server,
    visitor,
    signedIn: async (name: Name) => {
      const client = visitor();
      await client.signIn(`${name}@example.com`);
      return client;
    },
  };
}
