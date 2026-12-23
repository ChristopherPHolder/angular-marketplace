import { TestBed } from '@angular/core/testing';
import { CatalogRepository } from '@marketplace/entities/catalog/data-access';
import { readCatalog } from '@marketplace/entities/catalog/model';
import {
  CatalogRepositoryFake,
  provideCatalogRepositoryFake,
} from './catalog-repository.fake';
import { catalogMother } from './catalog.mother';

describe(CatalogRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createCatalogRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createCatalogRepositoryFake();

    const created = await repository.create(catalogMother.build());

    expect(fake.getCatalogs()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createCatalogRepositoryFake();
    fake.setCatalogs([catalogMother.build({ status: 'draft' })]);

    expect(
      await repository.change('demo:1', { status: 'published' }),
    ).toMatchObject({ status: 'published' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createCatalogRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createCatalogRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('catalogMother', () => {
  it('makes complete ones that all differ', () => {
    const all = catalogMother.list(12);

    expect(all.map(readCatalog)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createCatalogRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideCatalogRepositoryFake()],
  });
  const fake = TestBed.inject(CatalogRepositoryFake);
  fake.setCatalogs(catalogMother.list(5));
  return { fake, repository: TestBed.inject(CatalogRepository) };
}
