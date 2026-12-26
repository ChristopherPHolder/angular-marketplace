import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  API_REQUEST_KIND,
  ApiRequest,
  ApiRequestDraft,
} from '@marketplace/entities/api-request/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { ApiRequestRecord, makeApiRequests } from './make-api-requests';

/** Requests that live in memory. What people change stays until the server stops. */
export function createDemoApiRequestSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<ApiRequest, ApiRequestDraft> {
  const demo = connection.market(market);

  const settle = (item: ApiRequestRecord): ApiRequest => ({
    ...item,
    keyName: demo.nameOf('api-key', item.keyId),
    ownerName: demo.nameOf('user', item.ownerId),
  });
  const table = demo.tableOf(API_REQUEST_KIND, makeApiRequests, settle);

  return demoSource<ApiRequest, ApiRequestDraft, ApiRequestRecord>({
    kind: API_REQUEST_KIND,
    table,
    begin: (draft, id) => ({ ...draft, id }),
    settle,
  });
}
