import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { BookingRepository } from '@marketplace/entities/booking/data-access';
import {
  BookingRepositoryFake,
  bookingMother,
} from '@marketplace/entities/booking/testing';
import { AvailabilityCalendarStore } from '@marketplace/rentals/availability-calendar/data-access';
import { provideAvailabilityCalendarFakes } from './provide-availability-calendar-fakes';

describe(provideAvailabilityCalendarFakes, () => {
  it('starts with a few bookings', async () => {
    TestBed.configureTestingModule({
      providers: [provideAvailabilityCalendarFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AvailabilityCalendarStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAvailabilityCalendarFakes({
          bookings: [bookingMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(BookingRepositoryFake).getBookings()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideAvailabilityCalendarFakes()],
    });
    TestBed.inject(BookingRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BookingRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
