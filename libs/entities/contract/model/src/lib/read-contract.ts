import type { Contract } from './contract';
import { CONTRACT_KIND_OPTIONS, CONTRACT_STATUSES } from './contract-options';
import { flag, moment, money, number, object, oneOf, text } from './readers';

const read = object<Contract>(
  {
    id: text,
    status: oneOf(CONTRACT_STATUSES),
    title: text,
    number: text,
    kind: oneOf(CONTRACT_KIND_OPTIONS),
    companyId: text,
    companyName: text,
    ownerId: text,
    ownerName: text,
    value: money,
    startsAt: moment,
    endsAt: moment,
    noticeDays: number,
    renews: flag,
  },
  {},
);

/**
 * Reads what arrived over the network. Without a part that is always there,
 * it is `undefined`, so nothing half-finished gets on a page.
 */
export function readContract(value: unknown): Contract | undefined {
  return read(value);
}
