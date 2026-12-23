import type { Release } from './release';
import type { ReleaseStatus } from './release-options';

/** What to call one, in a list or a page title. */
export function releaseTitle(release: Release): string {
  return release.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<ReleaseStatus, readonly ReleaseStatus[]>> = {
  planned: ['rolling', 'cancelled'],
  rolling: ['live', 'rolled-back'],
  live: ['rolled-back'],
  'rolled-back': ['planned'],
  cancelled: [],
};

const OPEN: readonly ReleaseStatus[] = ['planned', 'rolling'];

export function nextReleaseStatuses({
  status,
}: Pick<Release, 'status'>): readonly ReleaseStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canReleaseBecome(
  { status }: Pick<Release, 'status'>,
  next: ReleaseStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isReleaseOpen({ status }: Pick<Release, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function releaseProblem({
  status,
  rolledOut,
}: Pick<Release, 'status' | 'rolledOut'>): string | undefined {
  return status === 'live' && rolledOut < 100
    ? 'Roll it out to everybody first'
    : undefined;
}
