import type { Till } from './till';
import type { TillStatus } from './till-options';

/** What to call one, in a list or a page title. */
export function tillTitle(till: Till): string {
  return till.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<TillStatus, readonly TillStatus[]>> = {
  closed: ['open'],
  open: ['closed'],
};

const OPEN: readonly TillStatus[] = ['open'];

export function nextTillStatuses({
  status,
}: Pick<Till, 'status'>): readonly TillStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canTillBecome(
  { status }: Pick<Till, 'status'>,
  next: TillStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isTillOpen({ status }: Pick<Till, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Too much is positive, missing money is negative. Nothing while nobody counted. */
export function tillDifference({
  expected,
  counted,
}: Pick<Till, 'expected' | 'counted'>): number | undefined {
  return counted
    ? Math.round((counted.amount - expected.amount) * 100) / 100
    : undefined;
}

export function tillProblem({
  status,
  userId,
}: Pick<Till, 'status' | 'userId'>): string | undefined {
  return status === 'open' && !userId ? 'Say who is at the till' : undefined;
}
