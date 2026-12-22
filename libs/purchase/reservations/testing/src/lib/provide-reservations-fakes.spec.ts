import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { BookingRepository } from '@marketplace/entities/booking/data-access';
import {
  BookingRepositoryFake,
  bookingMother,
} from '@marketplace/entities/booking/testing';
import { ReservationsStore } from '@marketplace/purchase/reservations/data-access';
import { provideReservationsFakes } from './provide-reservations-fakes';

describe(provideReservationsFakes, () => {
  it('starts with a few bookings', async () => {
    TestBed.configureTestingModule({
      providers: [provideReservationsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ReservationsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideReservationsFakes({
          bookings: [bookingMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(BookingRepositoryFake).getBookings()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideReservationsFakes()] });
    TestBed.inject(BookingRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BookingRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
