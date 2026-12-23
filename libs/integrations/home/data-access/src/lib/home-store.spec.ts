import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import { provideSyncRunRepositoryFake } from '@marketplace/entities/sync-run/testing';
import { HomeStore } from './home-store';

describe(HomeStore, () => {
  it('lists again after something was removed', async () => {
    const { store, sourceConnectionFake } = createStore();
    sourceConnectionFake.setSourceConnections(sourceConnectionMother.list(3));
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
      store.steps(sourceConnectionMother.build({ status: 'setup' })),
    ).toContainEqual({ value: 'connected', label: 'Connect' });
  });

  it('takes a step', async () => {
    const { store, sourceConnectionFake } = createStore();
    const sourceConnection = sourceConnectionMother.build({ status: 'setup' });
    sourceConnectionFake.setSourceConnections([sourceConnection]);

    await expect(
      store.move(sourceConnection, 'connected'),
    ).resolves.toMatchObject({ status: 'connected' });

    expect(sourceConnectionFake.getSourceConnections()).toMatchObject([
      { status: 'connected' },
    ]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'rotate-credentials',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'integrations/home/rotate-credentials',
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
        provideSourceConnectionRepositoryFake(),
        provideSyncRunRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(HomeStore),
      api: TestBed.inject(ApiClientFake),
      sourceConnectionFake: TestBed.inject(SourceConnectionRepositoryFake),
    };
  }
});
