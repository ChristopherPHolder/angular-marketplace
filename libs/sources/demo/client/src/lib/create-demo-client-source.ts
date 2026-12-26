import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Client,
  CLIENT_KIND,
  ClientDraft,
} from '@marketplace/entities/client/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { makeClients } from './make-clients';

/** Clients that live in memory. What people change stays until the server stops. */
export function createDemoClientSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Client, ClientDraft> {
  const demo = connection.market(market);

  const settle = (item: Client): Client => item;
  const table = demo.tableOf(CLIENT_KIND, makeClients, settle);

  return demoSource<Client, ClientDraft, Client>({
    kind: CLIENT_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'trial',
      markets: 0,
      usage: 0,
      signedAt: now,
      ...draft,
      id,
    }),
    settle,
  });
}
