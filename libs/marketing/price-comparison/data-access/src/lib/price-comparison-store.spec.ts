import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import {
  SourceConnectionRepositoryFake,
  provideSourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import { PriceComparisonStore } from './price-comparison-store';

describe(PriceComparisonStore, () => {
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

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/marketing/price-comparison/feed-errors';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('feed-errors'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('feed-errors', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideListingRepositoryFake(),
        provideSourceConnectionRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(PriceComparisonStore),
      api: TestBed.inject(ApiClientFake),
      sourceConnectionFake: TestBed.inject(SourceConnectionRepositoryFake),
    };
  }
});
