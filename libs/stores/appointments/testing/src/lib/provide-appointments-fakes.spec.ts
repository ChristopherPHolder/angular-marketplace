import { TestBed } from '@angular/core/testing';
import { BookingRepository } from '@marketplace/entities/booking/data-access';
import {
  BookingRepositoryFake,
  bookingMother,
} from '@marketplace/entities/booking/testing';
import { AppointmentsStore } from '@marketplace/stores/appointments/data-access';
import { provideAppointmentsFakes } from './provide-appointments-fakes';

describe(provideAppointmentsFakes, () => {
  it('starts with a few bookings', async () => {
    TestBed.configureTestingModule({ providers: [provideAppointmentsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AppointmentsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAppointmentsFakes({
          bookings: [bookingMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(BookingRepositoryFake).getBookings()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideAppointmentsFakes()] });
    TestBed.inject(BookingRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BookingRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
