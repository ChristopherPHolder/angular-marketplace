import type { Recall } from './recall';
import {
  RECALL_REMEDY_OPTIONS,
  RECALL_RISK_OPTIONS,
  RECALL_STATUSES,
} from './recall-options';
import { listOf, moment, number, object, oneOf, text } from './readers';

const read = object<Recall>(
  {
    id: text,
    status: oneOf(RECALL_STATUSES),
    title: text,
    number: text,
    itemId: text,
    itemName: text,
    risk: oneOf(RECALL_RISK_OPTIONS),
    reason: text,
    remedy: oneOf(RECALL_REMEDY_OPTIONS),
    batches: listOf(text),
    sold: number,
    returned: number,
    ownerId: text,
    ownerName: text,
  },
  {
    instructions: text,
    startedAt: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readRecall(value: unknown): Recall | undefined {
  return read(value);
}
