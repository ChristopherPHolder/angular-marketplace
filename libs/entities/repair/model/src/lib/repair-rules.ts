import type { Repair } from './repair';
import type { RepairStatus } from './repair-options';

/** What to call one, in a list or a page title. */
export function repairTitle(repair: Repair): string {
  return repair.fault;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<RepairStatus, readonly RepairStatus[]>> = {
  received: ['diagnosed', 'cancelled'],
  diagnosed: ['working', 'cancelled'],
  working: ['ready', 'cancelled'],
  ready: ['returned'],
  returned: [],
  cancelled: [],
};

const OPEN: readonly RepairStatus[] = [
  'received',
  'diagnosed',
  'working',
  'ready',
];

export function nextRepairStatuses({
  status,
}: Pick<Repair, 'status'>): readonly RepairStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canRepairBecome(
  { status }: Pick<Repair, 'status'>,
  next: RepairStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isRepairOpen({ status }: Pick<Repair, 'status'>): boolean {
  return OPEN.includes(status);
}

export function isRepairLate(
  repair: Pick<Repair, 'status' | 'promisedAt'>,
  now = new Date(),
): boolean {
  return (
    ['received', 'diagnosed', 'working'].includes(repair.status) &&
    Date.parse(repair.promisedAt) < now.getTime()
  );
}

export function repairProblem({
  status,
  diagnosis,
  warranty,
  cost,
}: Repair): string | undefined {
  if (status !== 'received' && status !== 'cancelled' && !diagnosis)
    return 'Say what was found first';
  return warranty && cost && cost.amount > 0
    ? 'Under warranty nobody pays'
    : undefined;
}
