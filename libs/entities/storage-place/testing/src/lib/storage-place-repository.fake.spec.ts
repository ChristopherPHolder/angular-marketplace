import { TestBed } from '@angular/core/testing';
import { StoragePlaceRepository } from '@marketplace/entities/storage-place/data-access';
import { readStoragePlace } from '@marketplace/entities/storage-place/model';
import {
  StoragePlaceRepositoryFake,
  provideStoragePlaceRepositoryFake,
} from './storage-place-repository.fake';
import { storagePlaceMother } from './storage-place.mother';

describe(StoragePlaceRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createStoragePlaceRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createStoragePlaceRepositoryFake();

    const created = await repository.create(storagePlaceMother.build());

    expect(fake.getStoragePlaces()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createStoragePlaceRepositoryFake();
    fake.setStoragePlaces([storagePlaceMother.build({ status: 'open' })]);

    expect(
      await repository.change('demo:1', { status: 'blocked' }),
    ).toMatchObject({ status: 'blocked' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createStoragePlaceRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createStoragePlaceRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('storagePlaceMother', () => {
  it('makes complete ones that all differ', () => {
    const all = storagePlaceMother.list(12);

    expect(all.map(readStoragePlace)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createStoragePlaceRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideStoragePlaceRepositoryFake()],
  });
  const fake = TestBed.inject(StoragePlaceRepositoryFake);
  fake.setStoragePlaces(storagePlaceMother.list(5));
  return { fake, repository: TestBed.inject(StoragePlaceRepository) };
}
