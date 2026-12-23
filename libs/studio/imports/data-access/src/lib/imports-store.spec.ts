import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideMarketRepositoryFake } from '@marketplace/entities/market/testing';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import { ImportsStore } from './imports-store';

describe(ImportsStore, () => {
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

  it('counts the ones that fit', async () => {
    const { store, sourceConnectionFake } = createStore();
    sourceConnectionFake.setSourceConnections(sourceConnectionMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('says so when everything came in', async () => {
    const { store, sourceConnectionFake } = createStore();
    const connection = sourceConnectionMother.build({ status: 'setup' });
    sourceConnectionFake.setSourceConnections([
      { ...connection, status: 'connected' },
    ]);

    await store.check(connection);

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'import.finished' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideSourceConnectionRepositoryFake(),
        provideMarketRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ImportsStore),
      sourceConnectionFake: TestBed.inject(SourceConnectionRepositoryFake),
    };
  }
});
