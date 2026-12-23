import type { Cover } from './cover';
import type { CoverStatus } from './cover-options';

/** What to call one, in a list or a page title. */
export function coverTitle(cover: Cover): string {
  return `${cover.product}: ${cover.userName}`;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<CoverStatus, readonly CoverStatus[]>> = {
  quoted: ['active', 'cancelled'],
  active: ['expired', 'cancelled'],
  expired: ['active'],
  cancelled: [],
};

const OPEN: readonly CoverStatus[] = ['quoted', 'active'];

export function nextCoverStatuses({
  status,
}: Pick<Cover, 'status'>): readonly CoverStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canCoverBecome(
  { status }: Pick<Cover, 'status'>,
  next: CoverStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isCoverOpen({ status }: Pick<Cover, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function coverProblem({
  excess,
  insured,
}: Pick<Cover, 'excess' | 'insured'>): string | undefined {
  return excess.amount > insured.amount
    ? 'The own share is more than what is insured'
    : undefined;
}
