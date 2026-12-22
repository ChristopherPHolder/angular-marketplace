import { TestBed } from '@angular/core/testing';
import { BookingRepository } from '@marketplace/entities/booking/data-access';
import { readBooking } from '@marketplace/entities/booking/model';
import {
  BookingRepositoryFake,
  provideBookingRepositoryFake,
} from './booking-repository.fake';
import { bookingMother } from './booking.mother';

describe(BookingRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createBookingRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createBookingRepositoryFake();

    const created = await repository.create(bookingMother.build());

    expect(fake.getBookings()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createBookingRepositoryFake();
    fake.setBookings([bookingMother.build({ status: 'requested' })]);

    await expect(
      repository.change('demo:1', { status: 'completed' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'confirmed' }),
    ).toMatchObject({ status: 'confirmed' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createBookingRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createBookingRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('bookingMother', () => {
  it('makes complete ones that all differ', () => {
    const all = bookingMother.list(12);

    expect(all.map(readBooking)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createBookingRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideBookingRepositoryFake()],
  });
  const fake = TestBed.inject(BookingRepositoryFake);
  fake.setBookings(bookingMother.list(5));
  return { fake, repository: TestBed.inject(BookingRepository) };
}
