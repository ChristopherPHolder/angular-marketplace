import type { ApiKey } from './api-key';
import { API_KEY_MODE_OPTIONS, API_KEY_STATUSES } from './api-key-options';
import { listOf, moment, number, object, oneOf, text } from './readers';

const read = object<ApiKey>(
  {
    id: text,
    status: oneOf(API_KEY_STATUSES),
    name: text,
    ownerId: text,
    ownerName: text,
    mode: oneOf(API_KEY_MODE_OPTIONS),
    hint: text,
    scopes: listOf(text),
    addresses: listOf(text),
    requestsPerMinute: number,
    requests: number,
    createdAt: moment,
  },
  {
    appId: text,
    appName: text,
    expiresAt: moment,
    lastUsedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readApiKey(value: unknown): ApiKey | undefined {
  return read(value);
}
