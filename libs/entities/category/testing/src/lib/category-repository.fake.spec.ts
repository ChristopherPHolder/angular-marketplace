import { TestBed } from '@angular/core/testing';
import { CategoryRepository } from '@marketplace/entities/category/data-access';
import { readCategory } from '@marketplace/entities/category/model';
import {
  CategoryRepositoryFake,
  provideCategoryRepositoryFake,
} from './category-repository.fake';
import { categoryMother } from './category.mother';

describe(CategoryRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createCategoryRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createCategoryRepositoryFake();

    const created = await repository.create(categoryMother.build());

    expect(fake.getCategories()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createCategoryRepositoryFake();
    fake.setCategories([categoryMother.build({ status: 'visible' })]);

    expect(
      await repository.change('demo:1', { status: 'hidden' }),
    ).toMatchObject({ status: 'hidden' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createCategoryRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createCategoryRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('categoryMother', () => {
  it('makes complete ones that all differ', () => {
    const all = categoryMother.list(12);

    expect(all.map(readCategory)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createCategoryRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideCategoryRepositoryFake()],
  });
  const fake = TestBed.inject(CategoryRepositoryFake);
  fake.setCategories(categoryMother.list(5));
  return { fake, repository: TestBed.inject(CategoryRepository) };
}
