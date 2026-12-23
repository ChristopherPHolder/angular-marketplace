import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  BookingRepositoryFake,
  bookingMother,
  provideBookingRepositoryFake,
} from '@marketplace/entities/booking/testing';
import { provideStoreRepositoryFake } from '@marketplace/entities/store/testing';
import { AppointmentsStore } from './appointments-store';

describe(AppointmentsStore, () => {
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

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideBookingRepositoryFake(),
        provideStoreRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(AppointmentsStore),
      bookingFake: TestBed.inject(BookingRepositoryFake),
    };
  }
});
