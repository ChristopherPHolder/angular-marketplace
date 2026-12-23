import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import { ConnectorsStore } from './connectors-store';

describe(ConnectorsStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideSourceConnectionRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ConnectorsStore),
      sourceConnectionFake: TestBed.inject(SourceConnectionRepositoryFake),
    };
  }
});
