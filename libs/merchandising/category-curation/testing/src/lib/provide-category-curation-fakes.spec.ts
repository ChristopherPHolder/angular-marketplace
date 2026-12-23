import { TestBed } from '@angular/core/testing';
import { CategoryRepository } from '@marketplace/entities/category/data-access';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { provideCategoryCurationFakes } from './provide-category-curation-fakes';

describe(provideCategoryCurationFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideCategoryCurationFakes({
          categories: [categoryMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(
      TestBed.inject(CategoryRepositoryFake).getCategories(),
    ).toMatchObject([{ id: 'demo:9' }]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideCategoryCurationFakes()],
    });
    TestBed.inject(CategoryRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(CategoryRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
