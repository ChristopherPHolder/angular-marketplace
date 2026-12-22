import { TestBed } from '@angular/core/testing';
import { ListingRepository } from '@marketplace/entities/listing/data-access';
import { readListing } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  provideListingRepositoryFake,
} from './listing-repository.fake';
import { listingMother } from './listing.mother';

describe(ListingRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createListingRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createListingRepositoryFake();

    const created = await repository.create(listingMother.build());

    expect(fake.getListings()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createListingRepositoryFake();
    fake.setListings([listingMother.build({ status: 'draft' })]);

    await expect(
      repository.change('demo:1', { status: 'live' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'review' }),
    ).toMatchObject({ status: 'review' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createListingRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createListingRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('listingMother', () => {
  it('makes complete ones that all differ', () => {
    const all = listingMother.list(12);

    expect(all.map(readListing)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createListingRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideListingRepositoryFake()],
  });
  const fake = TestBed.inject(ListingRepositoryFake);
  fake.setListings(listingMother.list(5));
  return { fake, repository: TestBed.inject(ListingRepository) };
}
