import type { Goal } from './goal';
import { GOAL_STATUSES } from './goal-options';
import { moment, number, object, oneOf, text } from './readers';

const read = object<Goal>(
  {
    id: text,
    status: oneOf(GOAL_STATUSES),
    title: text,
    ownerId: text,
    ownerName: text,
    measure: text,
    target: number,
    current: number,
    dueAt: moment,
  },
  {},
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readGoal(value: unknown): Goal | undefined {
  return read(value);
}
