import { TestBed } from '@angular/core/testing';
import { CollectionRepository } from '@marketplace/entities/collection/data-access';
import { readCollection } from '@marketplace/entities/collection/model';
import {
  CollectionRepositoryFake,
  provideCollectionRepositoryFake,
} from './collection-repository.fake';
import { collectionMother } from './collection.mother';

describe(CollectionRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createCollectionRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createCollectionRepositoryFake();

    const created = await repository.create(collectionMother.build());

    expect(fake.getCollections()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createCollectionRepositoryFake();
    fake.setCollections([collectionMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'archived' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'published' }),
    ).toMatchObject({ status: 'published' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createCollectionRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createCollectionRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('collectionMother', () => {
  it('makes complete ones that all differ', () => {
    const all = collectionMother.list(12);

    expect(all.map(readCollection)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createCollectionRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideCollectionRepositoryFake()],
  });
  const fake = TestBed.inject(CollectionRepositoryFake);
  fake.setCollections(collectionMother.list(5));
  return { fake, repository: TestBed.inject(CollectionRepository) };
}
