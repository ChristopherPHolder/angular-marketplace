import { TestBed } from '@angular/core/testing';
import { SeasonRepository } from '@marketplace/entities/season/data-access';
import { readSeason } from '@marketplace/entities/season/model';
import {
  SeasonRepositoryFake,
  provideSeasonRepositoryFake,
} from './season-repository.fake';
import { seasonMother } from './season.mother';

describe(SeasonRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createSeasonRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createSeasonRepositoryFake();

    const created = await repository.create(seasonMother.build());

    expect(fake.getSeasons()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createSeasonRepositoryFake();
    fake.setSeasons([seasonMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'ended' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'on-sale' }),
    ).toMatchObject({ status: 'on-sale' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createSeasonRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createSeasonRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('seasonMother', () => {
  it('makes complete ones that all differ', () => {
    const all = seasonMother.list(12);

    expect(all.map(readSeason)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createSeasonRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideSeasonRepositoryFake()],
  });
  const fake = TestBed.inject(SeasonRepositoryFake);
  fake.setSeasons(seasonMother.list(5));
  return { fake, repository: TestBed.inject(SeasonRepository) };
}
