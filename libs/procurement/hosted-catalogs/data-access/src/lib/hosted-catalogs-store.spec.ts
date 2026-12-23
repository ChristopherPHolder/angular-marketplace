import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CatalogRepositoryFake,
  catalogMother,
  provideCatalogRepositoryFake,
} from '@marketplace/entities/catalog/testing';
import { provideItemRepositoryFake } from '@marketplace/entities/item/testing';
import { HostedCatalogsStore } from './hosted-catalogs-store';

describe(HostedCatalogsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, catalogFake } = createStore();
    catalogFake.setCatalogs(catalogMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, catalogFake } = createStore();
    catalogFake.setCatalogs(catalogMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('upload-a-catalog', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'procurement/hosted-catalogs/upload-a-catalog',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path =
      'markets/wheels/settings/procurement/hosted-catalogs/map-catalog-columns';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('map-catalog-columns'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('map-catalog-columns', { name: 'Orchard' });

    expect(api.writes).toMatchObject([
      { method: 'PUT', path, body: { name: 'Orchard' } },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideCatalogRepositoryFake(),
        provideItemRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(HostedCatalogsStore),
      api: TestBed.inject(ApiClientFake),
      catalogFake: TestBed.inject(CatalogRepositoryFake),
    };
  }
});
