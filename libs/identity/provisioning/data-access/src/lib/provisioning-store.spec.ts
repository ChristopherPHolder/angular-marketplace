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
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { ProvisioningStore } from './provisioning-store';

describe(ProvisioningStore, () => {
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

    await store.send(
      'map-a-group-to-a-role',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'identity/provisioning/map-a-group-to-a-role',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/identity/provisioning/set-up-provisioning';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('set-up-provisioning'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('set-up-provisioning', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideSyncRunRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ProvisioningStore),
      api: TestBed.inject(ApiClientFake),
      syncRunFake: TestBed.inject(SyncRunRepositoryFake),
    };
  }
});
