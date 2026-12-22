import type { Claim } from './claim';
import {
  CLAIM_REASON_OPTIONS,
  CLAIM_STATUSES,
  CLAIM_WISH_OPTIONS,
} from './claim-options';
import { listOf, moment, money, object, oneOf, picture, text } from './readers';

const read = object<Claim>(
  {
    id: text,
    status: oneOf(CLAIM_STATUSES),
    subject: text,
    description: text,
    reason: oneOf(CLAIM_REASON_OPTIONS),
    wish: oneOf(CLAIM_WISH_OPTIONS),
    orderId: text,
    orderName: text,
    openedById: text,
    openedByName: text,
    amount: money,
    evidence: listOf(picture),
    openedAt: moment,
    answerBy: moment,
  },
  {
    decision: text,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readClaim(value: unknown): Claim | undefined {
  return read(value);
}
