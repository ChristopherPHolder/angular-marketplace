import { readSyncRun } from './read-sync-run';
import { syncRunWords, selectSyncRuns } from './select-sync-runs';
import type { SyncRun } from './sync-run';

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

describe(readSyncRun, () => {
  it('reads what we send, and nothing else', () => {
    expect(readSyncRun({ ...syncRun, surprise: true })).toEqual(syncRun);
  });

  it('refuses it without connectionName', () => {
    expect(
      readSyncRun({ ...syncRun, connectionName: undefined }),
    ).toBeUndefined();
    expect(readSyncRun({ ...syncRun, status: 'made-up' })).toBeUndefined();
    expect(readSyncRun('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readSyncRun({ ...syncRun, finishedAt: Symbol() })).toEqual(syncRun);
  });
});

describe(selectSyncRuns, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...syncRun, id: `demo:${id}` }));
    const all = [syncRun, ...others];

    expect(syncRunWords(syncRun)).toContain('Old shop');
    expect(
      selectSyncRuns(all, { text: 'old', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectSyncRuns(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectSyncRuns(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
