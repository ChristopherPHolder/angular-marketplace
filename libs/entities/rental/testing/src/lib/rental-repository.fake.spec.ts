import { TestBed } from '@angular/core/testing';
import { RentalRepository } from '@marketplace/entities/rental/data-access';
import { readRental } from '@marketplace/entities/rental/model';
import {
  RentalRepositoryFake,
  provideRentalRepositoryFake,
} from './rental-repository.fake';
import { rentalMother } from './rental.mother';

describe(RentalRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createRentalRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createRentalRepositoryFake();

    const created = await repository.create(rentalMother.build());

    expect(fake.getRentals()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createRentalRepositoryFake();
    fake.setRentals([rentalMother.build({ status: 'reserved' })]);

    await expect(
      repository.change('demo:1', { status: 'late' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(await repository.change('demo:1', { status: 'out' })).toMatchObject({
      status: 'out',
    });
  });

  it('fails on request', async () => {
    const { repository, fake } = createRentalRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createRentalRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('rentalMother', () => {
  it('makes complete ones that all differ', () => {
    const all = rentalMother.list(12);

    expect(all.map(readRental)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createRentalRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideRentalRepositoryFake()],
  });
  const fake = TestBed.inject(RentalRepositoryFake);
  fake.setRentals(rentalMother.list(5));
  return { fake, repository: TestBed.inject(RentalRepository) };
}
