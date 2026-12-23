import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { ApiRequestSource } from '@marketplace/entities/api-request/contract';
import {
  ApiRequest,
  ApiRequestDraft,
  apiRequestTitle,
  selectApiRequests,
} from '@marketplace/entities/api-request/model';

import { ApiRequestRecord, makeApiRequests } from './make-api-requests';

/** Requests that live in memory. What people change stays until the server stops. */
export function createDemoApiRequestSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): ApiRequestSource {
  const demo = connection.market(market);

  const settle = (item: ApiRequestRecord): ApiRequest => ({
    ...item,
    keyName: demo.nameOf('api-key', item.keyId),
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.table<ApiRequest>(
    'api-request',
    apiRequestTitle,
    (start, chance) => makeApiRequests(start, chance).map(settle),
  );

  return demoSource<ApiRequest, ApiRequestDraft, ApiRequestRecord>({
    label: 'request',
    table,
    select: selectApiRequests,
    begin: (draft, id) => ({ ...draft, id }),
    settle,
  });
}
