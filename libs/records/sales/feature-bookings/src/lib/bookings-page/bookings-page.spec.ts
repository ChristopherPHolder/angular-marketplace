import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { bookingTitle } from '@marketplace/entities/booking/model';
import {
  bookingMother,
  provideBookingRepositoryFake,
  BookingRepositoryFake,
} from '@marketplace/entities/booking/testing';
import { BookingsPage } from './bookings-page';

describe(BookingsPage, () => {
  it('shows what there is', async () => {
    const one = bookingMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideBookingRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(BookingRepositoryFake).setBookings([one]);
    TestBed.createComponent(BookingsPage);

    expect(
      (await screen.findAllByText(bookingTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
