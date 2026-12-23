import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BookingRepositoryFake,
  bookingMother,
} from '@marketplace/entities/booking/testing';
import {
  SpacesSeed,
  provideSpacesFakes,
} from '@marketplace/facilities/spaces/testing';
import { MyBookingWidget } from '../my-booking-widget/my-booking-widget';

describe(MyBookingWidget, () => {
  it('counts down to the next one', async () => {
    mountMyBooking();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountMyBooking({ seed: { bookings: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('You have booked nothing')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountMyBooking({ seed: { bookings: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('You have booked nothing');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountMyBooking({ seed: { bookings: [] } });

    const words = await screen.findByText('You have booked nothing');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountMyBooking({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountMyBooking({
    seed = {
      bookings: [
        bookingMother.build({
          id: 'demo:1',
          status: 'confirmed',
          startsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SpacesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSpacesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BookingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(MyBookingWidget);
    return repository;
  }
});
