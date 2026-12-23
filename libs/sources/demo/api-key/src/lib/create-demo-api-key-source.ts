import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ApiKeySource } from '@marketplace/entities/api-key/contract';
import {
  ApiKey,
  ApiKeyDraft,
  canApiKeyBecome,
  apiKeyTitle,
  selectApiKeys,
  apiKeyProblem,
} from '@marketplace/entities/api-key/model';

import { ApiKeyRecord, makeApiKeys } from './make-api-keys';

/** API keys that live in memory. What people change stays until the server stops. */
export function createDemoApiKeySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ApiKeySource {
  const demo = connection.market(market);

  const settle = (item: ApiKeyRecord): ApiKey => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
    appName: item.appId ? demo.nameOf('app', item.appId) : undefined,
  });
  const table = demo.table<ApiKey>('api-key', apiKeyTitle, (start, chance) =>
    makeApiKeys(start, chance).map(settle),
  );

  return demoSource<ApiKey, ApiKeyDraft, ApiKeyRecord>({
    label: 'api key',
    table,
    select: selectApiKeys,
    begin: (draft, id) => ({
      status: 'active',
      hint: `mk_${draft.mode}_…`,
      requests: 0,
      createdAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,

    canBecome: canApiKeyBecome,
    problem: (after) => apiKeyProblem(after, demo.now()),
  });
}
