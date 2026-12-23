import type { Release } from './release';
import { RELEASE_KIND_OPTIONS, RELEASE_STATUSES } from './release-options';
import { moment, number, object, oneOf, text } from './readers';

const read = object<Release>(
  {
    id: text,
    status: oneOf(RELEASE_STATUSES),
    name: text,
    kind: oneOf(RELEASE_KIND_OPTIONS),
    ownerId: text,
    ownerName: text,
    plannedAt: moment,
    changes: number,
    rolledOut: number,
  },
  {
    notes: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readRelease(value: unknown): Release | undefined {
  return read(value);
}
