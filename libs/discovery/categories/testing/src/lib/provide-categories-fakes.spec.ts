import { TestBed } from '@angular/core/testing';
import { CategoriesStore } from '@marketplace/discovery/categories/data-access';
import { CategoryRepository } from '@marketplace/entities/category/data-access';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { provideCategoriesFakes } from './provide-categories-fakes';

describe(provideCategoriesFakes, () => {
  it('starts with a few categories', async () => {
    TestBed.configureTestingModule({ providers: [provideCategoriesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(CategoriesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCategoriesFakes({
          categories: [categoryMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(CategoryRepositoryFake).getCategories(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideCategoriesFakes()] });
    TestBed.inject(CategoryRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CategoryRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
