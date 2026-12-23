import type { Policy } from './policy';
import { POLICY_AREA_OPTIONS, POLICY_STATUSES } from './policy-options';
import { moment, number, object, oneOf, text } from './readers';

const read = object<Policy>(
  {
    id: text,
    status: oneOf(POLICY_STATUSES),
    title: text,
    area: oneOf(POLICY_AREA_OPTIONS),
    summary: text,
    ownerId: text,
    ownerName: text,
    version: number,
    effectiveAt: moment,
  },
  {
    reviewAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readPolicy(value: unknown): Policy | undefined {
  return read(value);
}
