import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ClientSource } from '@marketplace/entities/client/contract';
import {
  Client,
  ClientDraft,
  canClientBecome,
  clientTitle,
  selectClients,
} from '@marketplace/entities/client/model';

import { makeClients } from './make-clients';

/** Clients that live in memory. What people change stays until the server stops. */
export function createDemoClientSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ClientSource {
  const demo = connection.market(market);

  const settle = (item: Client): Client => item;
  const table = demo.table<Client>('client', clientTitle, (start, chance) =>
    makeClients(start, chance).map(settle),
  );

  return demoSource<Client, ClientDraft, Client>({
    label: 'client',
    table,
    select: selectClients,
    begin: (draft, id) => ({
      status: 'trial',
      markets: 0,
      usage: 0,
      signedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canClientBecome,
  });
}
