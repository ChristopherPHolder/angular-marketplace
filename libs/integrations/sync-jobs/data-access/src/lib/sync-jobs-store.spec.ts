import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  SyncRunRepositoryFake,
  provideSyncRunRepositoryFake,
  syncRunMother,
} from '@marketplace/entities/sync-run/testing';
import { provideTaskRepositoryFake } from '@marketplace/entities/task/testing';
import { SyncJobsStore } from './sync-jobs-store';

describe(SyncJobsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, syncRunFake } = createStore();
    syncRunFake.setSyncRuns(syncRunMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(syncRunMother.build({ status: 'failed' })),
    ).toContainEqual({ value: 'running', label: 'Start' });
    expect(store.steps(syncRunMother.build({ status: 'running' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, syncRunFake } = createStore();
    const syncRun = syncRunMother.build({ status: 'failed' });
    syncRunFake.setSyncRuns([syncRun]);

    await expect(store.move(syncRun, 'running')).resolves.toMatchObject({
      status: 'running',
    });

    expect(syncRunFake.getSyncRuns()).toMatchObject([{ status: 'running' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('schedule-a-sync', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'integrations/sync-jobs/schedule-a-sync',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideSyncRunRepositoryFake(),
        provideTaskRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SyncJobsStore),
      api: TestBed.inject(ApiClientFake),
      syncRunFake: TestBed.inject(SyncRunRepositoryFake),
    };
  }
});
