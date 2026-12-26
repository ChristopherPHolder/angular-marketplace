import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  API_KEY_KIND,
  ApiKey,
  ApiKeyDraft,
  apiKeyProblem,
} from '@marketplace/entities/api-key/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ApiKeyRecord, makeApiKeys } from './make-api-keys';

/** API keys that live in memory. What people change stays until the server stops. */
export function createDemoApiKeySource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<ApiKey, ApiKeyDraft> {
  const demo = connection.market(market);

  const settle = (item: ApiKeyRecord): ApiKey => ({
    ...item,
    ownerName: demo.nameOf('user', item.ownerId),
    appName: item.appId ? demo.nameOf('app', item.appId) : undefined,
  });
  const table = demo.tableOf(API_KEY_KIND, makeApiKeys, settle);

  return demoSource<ApiKey, ApiKeyDraft, ApiKeyRecord>({
    kind: API_KEY_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'active',
      hint: `mk_${draft.mode}_…`,
      requests: 0,
      createdAt: now,
      ...draft,
      id,
    }),
    settle,
    problem: (after, _before, now) => apiKeyProblem(after, new Date(now)),
  });
}
