import { TestBed } from '@angular/core/testing';
import { CoverRepository } from '@marketplace/entities/cover/data-access';
import { readCover } from '@marketplace/entities/cover/model';
import {
  CoverRepositoryFake,
  provideCoverRepositoryFake,
} from './cover-repository.fake';
import { coverMother } from './cover.mother';

describe(CoverRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createCoverRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createCoverRepositoryFake();

    const created = await repository.create(coverMother.build());

    expect(fake.getCovers()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createCoverRepositoryFake();
    fake.setCovers([coverMother.build({ status: 'quoted' })]);

    await expect(
      repository.change('demo:1', { status: 'expired' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'active' }),
    ).toMatchObject({ status: 'active' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createCoverRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createCoverRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('coverMother', () => {
  it('makes complete ones that all differ', () => {
    const all = coverMother.list(12);

    expect(all.map(readCover)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createCoverRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideCoverRepositoryFake()] });
  const fake = TestBed.inject(CoverRepositoryFake);
  fake.setCovers(coverMother.list(5));
  return { fake, repository: TestBed.inject(CoverRepository) };
}
