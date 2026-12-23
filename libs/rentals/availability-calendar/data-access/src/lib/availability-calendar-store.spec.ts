import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideAssetRepositoryFake } from '@marketplace/entities/asset/testing';
import {
  BookingRepositoryFake,
  bookingMother,
  provideBookingRepositoryFake,
} from '@marketplace/entities/booking/testing';
import { AvailabilityCalendarStore } from './availability-calendar-store';

describe(AvailabilityCalendarStore, () => {
  it('lists again after something was removed', async () => {
    const { store, bookingFake } = createStore();
    bookingFake.setBookings(bookingMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(
      store.steps(bookingMother.build({ status: 'requested' })),
    ).toContainEqual({ value: 'confirmed', label: 'Confirm' });
    expect(store.steps(bookingMother.build({ status: 'completed' }))).toEqual(
      [],
    );
  });

  it('takes a step', async () => {
    const { store, bookingFake } = createStore();
    const booking = bookingMother.build({ status: 'requested' });
    bookingFake.setBookings([booking]);

    await expect(store.move(booking, 'confirmed')).resolves.toMatchObject({
      status: 'confirmed',
    });

    expect(bookingFake.getBookings()).toMatchObject([{ status: 'confirmed' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('block-dates', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'rentals/availability-calendar/block-dates',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideBookingRepositoryFake(),
        provideAssetRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AvailabilityCalendarStore),
      api: TestBed.inject(ApiClientFake),
      bookingFake: TestBed.inject(BookingRepositoryFake),
    };
  }
});
