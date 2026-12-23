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
import { provideGoalRepositoryFake } from '@marketplace/entities/goal/testing';
import { AssortmentGapsStore } from './assortment-gaps-store';

describe(AssortmentGapsStore, () => {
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

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(categoryMother.build({ status: 'visible' })),
    ).toContainEqual({ value: 'hidden', label: 'Hide' });
  });

  it('takes a step', async () => {
    const { store, categoryFake } = createStore();
    const category = categoryMother.build({ status: 'visible' });
    categoryFake.setCategories([category]);

    await expect(store.move(category, 'hidden')).resolves.toMatchObject({
      status: 'hidden',
    });

    expect(categoryFake.getCategories()).toMatchObject([{ status: 'hidden' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'request-sellers-for-a-gap',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'seller-relations/assortment-gaps/request-sellers-for-a-gap',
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
        provideCategoryRepositoryFake(),
        provideGoalRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AssortmentGapsStore),
      api: TestBed.inject(ApiClientFake),
      categoryFake: TestBed.inject(CategoryRepositoryFake),
    };
  }
});
