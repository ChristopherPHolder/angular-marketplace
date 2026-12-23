import type { Requisition } from './requisition';
import { REQUISITION_STATUSES } from './requisition-options';
import { moment, money, number, object, oneOf, text } from './readers';

const read = object<Requisition>(
  {
    id: text,
    status: oneOf(REQUISITION_STATUSES),
    title: text,
    requesterId: text,
    requesterName: text,
    companyId: text,
    companyName: text,
    quantity: number,
    unitPrice: money,
    total: money,
    createdAt: moment,
  },
  {
    listingId: text,
    listingName: text,
    reason: text,
    approverId: text,
    approverName: text,
    answer: text,
    neededBy: moment,
  },
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readRequisition(value: unknown): Requisition | undefined {
  return read(value);
}
