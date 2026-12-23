import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { provideMarketRepositoryFake } from '@marketplace/entities/market/testing';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import { SourcesStore } from './sources-store';

describe(SourcesStore, () => {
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

  it('says so when a source stopped answering', async () => {
    const { store, sourceConnectionFake } = createStore();
    const connection = sourceConnectionMother.build({ status: 'setup' });
    sourceConnectionFake.setSourceConnections([
      { ...connection, status: 'failing' },
    ]);

    await store.check(connection);

    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'source.failed' },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/studio/sources/field-matching';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('field-matching'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('field-matching', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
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
      store: TestBed.inject(SourcesStore),
      api: TestBed.inject(ApiClientFake),
      sourceConnectionFake: TestBed.inject(SourceConnectionRepositoryFake),
    };
  }
});
