import { TestBed } from '@angular/core/testing';
import { VenueEventRepository } from '@marketplace/entities/venue-event/data-access';
import { readVenueEvent } from '@marketplace/entities/venue-event/model';
import {
  VenueEventRepositoryFake,
  provideVenueEventRepositoryFake,
} from './venue-event-repository.fake';
import { venueEventMother } from './venue-event.mother';

describe(VenueEventRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createVenueEventRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createVenueEventRepositoryFake();

    const created = await repository.create(venueEventMother.build());

    expect(fake.getVenueEvents()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createVenueEventRepositoryFake();
    fake.setVenueEvents([venueEventMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'paused' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'announced' }),
    ).toMatchObject({ status: 'announced' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createVenueEventRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createVenueEventRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('venueEventMother', () => {
  it('makes complete ones that all differ', () => {
    const all = venueEventMother.list(12);

    expect(all.map(readVenueEvent)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createVenueEventRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideVenueEventRepositoryFake()],
  });
  const fake = TestBed.inject(VenueEventRepositoryFake);
  fake.setVenueEvents(venueEventMother.list(5));
  return { fake, repository: TestBed.inject(VenueEventRepository) };
}
