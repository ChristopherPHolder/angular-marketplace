import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CategoryRepositoryFake,
  categoryMother,
  provideCategoryRepositoryFake,
} from '@marketplace/entities/category/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { provideMarketRepositoryFake } from '@marketplace/entities/market/testing';
import { SearchTuningStore } from './search-tuning-store';

describe(SearchTuningStore, () => {
  it('lists again after something was removed', async () => {
    const { store, categoryFake } = createStore();
    categoryFake.setCategories(categoryMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('counts the ones that fit', async () => {
    const { store, categoryFake } = createStore();
    categoryFake.setCategories(categoryMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  it('reads and keeps what belongs to a page', async () => {
    const { store, api } = createStore();
    const path = 'markets/wheels/settings/studio/search-tuning/ranking';
    api.onGet(path, { name: 'Harbour' });

    const settings = TestBed.runInInjectionContext(() =>
      store.settings('ranking'),
    );
    await expect.poll(() => settings.value()).toEqual({ name: 'Harbour' });
    await store.keep('ranking', { name: 'Orchard' });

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
        provideCategoryRepositoryFake(),
        provideMarketRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SearchTuningStore),
      api: TestBed.inject(ApiClientFake),
      categoryFake: TestBed.inject(CategoryRepositoryFake),
    };
  }
});
