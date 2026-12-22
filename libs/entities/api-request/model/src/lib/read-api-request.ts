import type { ApiRequest } from './api-request';
import { API_REQUEST_METHOD_OPTIONS } from './api-request-options';
import { moment, number, object, oneOf, record, text } from './readers';

const read = object<ApiRequest>(
  {
    id: text,
    method: oneOf(API_REQUEST_METHOD_OPTIONS),
    path: text,
    keyId: text,
    keyName: text,
    ownerId: text,
    ownerName: text,
    statusCode: number,
    milliseconds: number,
    at: moment,
  },
  {
    question: record,
    answer: record,
    problem: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readApiRequest(value: unknown): ApiRequest | undefined {
  return read(value);
}
