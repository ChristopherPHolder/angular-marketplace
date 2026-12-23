import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  CategoryRepositoryFake,
  categoryMother,
  provideCategoryRepositoryFake,
} from '@marketplace/entities/category/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { CategoryCurationStore } from './category-curation-store';

describe(CategoryCurationStore, () => {
  it('lists what is there, and nothing while there is no request', async () => {
    const { store, categoryFake } = createStore();
    categoryFake.setCategories(categoryMother.list(3));

    const page = TestBed.runInInjectionContext(() =>
      store.categories(() => ({ pageSize: 2 })),
    );
    const nothing = TestBed.runInInjectionContext(() =>
      store.categories(() => undefined),
    );

    await expect.poll(() => page.value()?.items.length).toBe(2);
    expect(nothing.value()).toBeUndefined();
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideCategoryRepositoryFake(),
        provideListingRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CategoryCurationStore),
      categoryFake: TestBed.inject(CategoryRepositoryFake),
    };
  }
});
