import { FastifyPluginAsync } from 'fastify';
import { AuthenticationSource } from '@marketplace/core/authentication/contract';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { SessionStore } from '@marketplace/server/session';
import { Client } from './client';
import { createMarketServer } from './create-market-server';
import { Name, createAccounts } from './people';

interface SignInOptions {
  readonly sessions: SessionStore;
  readonly authentication: () => AuthenticationSource;
  readonly onEnd: (sessionId: string) => void;
}

/** The routes below `/session`, where people come in through the front door. */
export async function createSignInServer(
  routes: FastifyPluginAsync<SignInOptions>,
  /** How the market does things, by domain. */
  rules?: MarketConfiguration['rules'],
) {
  const accounts = createAccounts();
  const { app } = await createMarketServer(
    (api, { sessions }) =>
      api.register(routes, {
        sessions,
        authentication: () => accounts,
        onEnd: () => undefined,
      }),
    { prefix: '/session', rules },
  );
  const visitor = () => new Client(app, { 'x-market': 'sneakers' });
  return {
    app,
    visitor,
    signedIn: async (name: Name) => {
      const client = visitor();
      await client.signIn(`${name}@example.com`);
      return client;
    },
  };
}
