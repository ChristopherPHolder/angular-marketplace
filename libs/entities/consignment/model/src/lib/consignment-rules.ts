import type { Money } from '@marketplace/toolkit/money';
import type { Consignment } from './consignment';
import type { ConsignmentStatus } from './consignment-options';

/** What to call one, in a list or a page title. */
export function consignmentTitle(consignment: Consignment): string {
  return consignment.title;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<ConsignmentStatus, readonly ConsignmentStatus[]>> =
  {
    offered: ['accepted', 'declined'],
    accepted: ['listed', 'returned'],
    listed: ['sold', 'returned'],
    sold: [],
    declined: [],
    returned: [],
  };

const OPEN: readonly ConsignmentStatus[] = ['offered', 'accepted', 'listed'];

export function nextConsignmentStatuses({
  status,
}: Pick<Consignment, 'status'>): readonly ConsignmentStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canConsignmentBecome(
  { status }: Pick<Consignment, 'status'>,
  next: ConsignmentStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isConsignmentOpen({
  status,
}: Pick<Consignment, 'status'>): boolean {
  return OPEN.includes(status);
}

/** What whoever brought it gets, when it goes for this much. */
export function payoutFor(
  { commission }: Pick<Consignment, 'commission'>,
  hammer: Money,
): Money {
  return {
    ...hammer,
    amount: Math.round(hammer.amount * (100 - commission)) / 100,
  };
}

export function consignmentProblem({
  estimate,
  reserve,
  pieces,
}: Consignment): string | undefined {
  if (pieces < 1) return 'At least one piece';
  if (reserve && reserve.amount > estimate.amount)
    return 'The lowest price is above the estimate';
  return undefined;
}
