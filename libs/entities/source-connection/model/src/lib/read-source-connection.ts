import type { SourceConnection } from './source-connection';
import {
  SOURCE_CONNECTION_SCHEDULE_OPTIONS,
  SOURCE_CONNECTION_STATUSES,
} from './source-connection-options';
import { listOf, moment, number, object, oneOf, text } from './readers';

const read = object<SourceConnection>(
  {
    id: text,
    status: oneOf(SOURCE_CONNECTION_STATUSES),
    name: text,
    source: text,
    marketId: text,
    marketName: text,
    provides: listOf(text),
    address: text,
    schedule: oneOf(SOURCE_CONNECTION_SCHEDULE_OPTIONS),
    items: number,
    successRate: number,
    milliseconds: number,
  },
  {
    keyHint: text,
    lastError: text,
    lastRunAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readSourceConnection(
  value: unknown,
): SourceConnection | undefined {
  return read(value);
}
