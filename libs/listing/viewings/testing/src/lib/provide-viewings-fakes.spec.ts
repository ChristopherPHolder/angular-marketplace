import { TestBed } from '@angular/core/testing';
import { BookingRepository } from '@marketplace/entities/booking/data-access';
import {
  BookingRepositoryFake,
  bookingMother,
} from '@marketplace/entities/booking/testing';
import { ViewingsStore } from '@marketplace/listing/viewings/data-access';
import { provideViewingsFakes } from './provide-viewings-fakes';

describe(provideViewingsFakes, () => {
  it('starts with a few bookings', async () => {
    TestBed.configureTestingModule({ providers: [provideViewingsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ViewingsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideViewingsFakes({
          bookings: [bookingMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(BookingRepositoryFake).getBookings()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideViewingsFakes()] });
    TestBed.inject(BookingRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(BookingRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
