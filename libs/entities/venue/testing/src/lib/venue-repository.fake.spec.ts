import { TestBed } from '@angular/core/testing';
import { VenueRepository } from '@marketplace/entities/venue/data-access';
import { readVenue } from '@marketplace/entities/venue/model';
import {
  VenueRepositoryFake,
  provideVenueRepositoryFake,
} from './venue-repository.fake';
import { venueMother } from './venue.mother';

describe(VenueRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createVenueRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createVenueRepositoryFake();

    const created = await repository.create(venueMother.build());

    expect(fake.getVenues()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createVenueRepositoryFake();
    fake.setVenues([venueMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'closed' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'open' })).toMatchObject(
      { status: 'open' },
    );
  });

  it('fails on request', async () => {
    const { repository, fake } = createVenueRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createVenueRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('venueMother', () => {
  it('makes complete ones that all differ', () => {
    const all = venueMother.list(12);

    expect(all.map(readVenue)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createVenueRepositoryFake() {
  TestBed.configureTestingModule({ providers: [provideVenueRepositoryFake()] });
  const fake = TestBed.inject(VenueRepositoryFake);
  fake.setVenues(venueMother.list(5));
  return { fake, repository: TestBed.inject(VenueRepository) };
}
