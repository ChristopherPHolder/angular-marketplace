import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { bookingTitle } from '@marketplace/entities/booking/model';
import {
  bookingMother,
  provideBookingRepositoryFake,
  BookingRepositoryFake,
} from '@marketplace/entities/booking/testing';
import { BookingRecordPage } from './booking-record-page';

describe(BookingRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = bookingMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideBookingRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(BookingRepositoryFake).setBookings([one]);
    TestBed.createComponent(BookingRecordPage);

    expect(
      (await screen.findAllByText(bookingTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
