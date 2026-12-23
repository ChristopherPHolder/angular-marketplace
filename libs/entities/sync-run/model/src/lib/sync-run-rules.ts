import type { SyncRun } from './sync-run';
import type { SyncRunStatus } from './sync-run-options';

/** What to call one, in a list or a page title. */
export function syncRunTitle(syncRun: SyncRun): string {
  return `${syncRun.connectionName}: ${syncRun.job}`;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<SyncRunStatus, readonly SyncRunStatus[]>> = {
  running: ['succeeded', 'failed'],
  succeeded: [],
  failed: ['running'],
};

const OPEN: readonly SyncRunStatus[] = ['running', 'failed'];

export function nextSyncRunStatuses({
  status,
}: Pick<SyncRun, 'status'>): readonly SyncRunStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canSyncRunBecome(
  { status }: Pick<SyncRun, 'status'>,
  next: SyncRunStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isSyncRunOpen({ status }: Pick<SyncRun, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Why it can't be like this. */
export function syncRunProblem({
  read,
  changed,
  failed,
}: Pick<SyncRun, 'read' | 'changed' | 'failed'>): string | undefined {
  return changed + failed > read ? 'More was touched than read' : undefined;
}
