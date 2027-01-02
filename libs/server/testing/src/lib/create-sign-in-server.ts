import { Layer } from 'effect';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { SessionLimits } from '@marketplace/server/session';
import { MarketServices, createMarketServer } from './create-market-server';
import { Name, createAccounts } from './people';
import { HttpServices } from '@marketplace/server/http/testing';

/** The routes below `/session`, where people come in through the front door. */
export async function createSignInServer(
  routes: Layer.Layer<never, never, MarketServices | HttpServices>,
  /** How the market does things, by domain. */
  rules?: MarketConfiguration['rules'],
  sessions?: SessionLimits,
) {
  const server = await createMarketServer(routes, {
    services: { authentication: createAccounts() },
    rules,
    sessions,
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
