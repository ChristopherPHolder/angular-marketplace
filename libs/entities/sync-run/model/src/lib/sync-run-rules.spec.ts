import type { SyncRun } from './sync-run';
import {
  canSyncRunBecome,
  isSyncRunOpen,
  nextSyncRunStatuses,
  syncRunProblem,
} from './sync-run-rules';

const syncRun: SyncRun = {
  id: 'demo:1',
  status: 'running',
  connectionName: 'Old shop',
  job: 'Listings',
  direction: 'in',
  startedAt: '2026-03-09T12:00:00Z',
  read: 100,
  changed: 0,
  failed: 0,
};
const create = (changes: Partial<SyncRun> = {}): SyncRun => ({
  ...syncRun,
  ...changes,
});

describe('the rules of a sync run', () => {
  it('goes from running only where it may', () => {
    const one = create({ status: 'running' });

    expect(nextSyncRunStatuses(one)).toEqual(['succeeded', 'failed']);
    expect(canSyncRunBecome(one, 'succeeded')).toBe(true);
  });

  it('knows when there is nothing left to do', () => {
    expect(isSyncRunOpen(create({ status: 'running' }))).toBe(true);
    expect(isSyncRunOpen(create({ status: 'succeeded' }))).toBe(false);
  });

  it('says what is wrong', () => {
    expect(syncRunProblem(create({ read: 1, changed: 1, failed: 1 }))).toBe(
      'More was touched than read',
    );
    expect(
      syncRunProblem(create({ read: 10, changed: 2, failed: 1 })),
    ).toBeUndefined();
  });
});
