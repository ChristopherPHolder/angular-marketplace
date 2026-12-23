import { TestBed } from '@angular/core/testing';
import { LiveShowRepository } from '@marketplace/entities/live-show/data-access';
import { readLiveShow } from '@marketplace/entities/live-show/model';
import {
  LiveShowRepositoryFake,
  provideLiveShowRepositoryFake,
} from './live-show-repository.fake';
import { liveShowMother } from './live-show.mother';

describe(LiveShowRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createLiveShowRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createLiveShowRepositoryFake();

    const created = await repository.create(liveShowMother.build());

    expect(fake.getLiveShows()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createLiveShowRepositoryFake();
    fake.setLiveShows([liveShowMother.build({ status: 'scheduled' })]);

    await expect(
      repository.change('demo:1', { status: 'ended' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'live' })).toMatchObject(
      { status: 'live' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createLiveShowRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createLiveShowRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('liveShowMother', () => {
  it('makes complete ones that all differ', () => {
    const all = liveShowMother.list(12);

    expect(all.map(readLiveShow)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createLiveShowRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideLiveShowRepositoryFake()],
  });
  const fake = TestBed.inject(LiveShowRepositoryFake);
  fake.setLiveShows(liveShowMother.list(5));
  return { fake, repository: TestBed.inject(LiveShowRepository) };
}
