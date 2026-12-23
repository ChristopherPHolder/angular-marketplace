import { TestBed } from '@angular/core/testing';
import { ReleaseRepository } from '@marketplace/entities/release/data-access';
import { readRelease } from '@marketplace/entities/release/model';
import {
  ReleaseRepositoryFake,
  provideReleaseRepositoryFake,
} from './release-repository.fake';
import { releaseMother } from './release.mother';

describe(ReleaseRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createReleaseRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createReleaseRepositoryFake();

    const created = await repository.create(releaseMother.build());

    expect(fake.getReleases()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createReleaseRepositoryFake();
    fake.setReleases([releaseMother.build({ status: 'planned' })]);

    await expect(
      repository.change('demo:1', { status: 'live' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'rolling' }),
    ).toMatchObject({ status: 'rolling' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createReleaseRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createReleaseRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('releaseMother', () => {
  it('makes complete ones that all differ', () => {
    const all = releaseMother.list(12);

    expect(all.map(readRelease)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createReleaseRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideReleaseRepositoryFake()],
  });
  const fake = TestBed.inject(ReleaseRepositoryFake);
  fake.setReleases(releaseMother.list(5));
  return { fake, repository: TestBed.inject(ReleaseRepository) };
}
