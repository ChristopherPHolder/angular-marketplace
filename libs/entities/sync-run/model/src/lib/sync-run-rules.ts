import type { SyncRun } from './sync-run';

/** Why it can't be like this. */
export function syncRunProblem({
  read,
  changed,
  failed,
}: Pick<SyncRun, 'read' | 'changed' | 'failed'>): string | undefined {
  return changed + failed > read ? 'More was touched than read' : undefined;
}
