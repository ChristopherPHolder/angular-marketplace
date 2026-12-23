import type { SyncRun } from './sync-run';
import {
  SYNC_RUN_DIRECTION_OPTIONS,
  SYNC_RUN_STATUSES,
} from './sync-run-options';
import { moment, number, object, oneOf, text } from './readers';

const read = object<SyncRun>(
  {
    id: text,
    status: oneOf(SYNC_RUN_STATUSES),
    connectionName: text,
    job: text,
    direction: oneOf(SYNC_RUN_DIRECTION_OPTIONS),
    startedAt: moment,
    read: number,
    changed: number,
    failed: number,
  },
  {
    finishedAt: moment,
    problem: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readSyncRun(value: unknown): SyncRun | undefined {
  return read(value);
}
