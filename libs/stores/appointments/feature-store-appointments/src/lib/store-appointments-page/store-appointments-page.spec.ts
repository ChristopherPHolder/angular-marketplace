import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { bookingTitle } from '@marketplace/entities/booking/model';
import {
  BookingRepositoryFake,
  bookingMother,
} from '@marketplace/entities/booking/testing';
import {
  AppointmentsSeed,
  provideAppointmentsFakes,
} from '@marketplace/stores/appointments/testing';
import { StoreAppointmentsPage } from '../store-appointments-page/store-appointments-page';

describe(StoreAppointmentsPage, () => {
  it('shows what there is', async () => {
    const bookings = bookingMother.list(3, { kind: 'appointment' });
    await openPage({ bookings });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Store appointments',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(bookingTitle(bookings[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { bookings: bookingMother.list(2, { kind: 'appointment' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const bookings = bookingMother.list(1, { kind: 'appointment' });
    await openPage({ bookings }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(BookingRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(bookingTitle(bookings[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      bookings: bookingMother.list(2, {
        kind: 'appointment',
        status: 'requested',
      }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Confirm (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(BookingRepositoryFake)
          .getBookings()
          .map(({ status }) => status),
      )
      .toEqual(['confirmed', 'confirmed']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = bookingMother.list(2, { kind: 'appointment' });
    await openPage(
      {
        bookings: [
          { ...first, status: 'requested' },
          { ...second, status: 'confirmed' },
        ],
      },
      '?status=confirmed',
    );

    expect(
      (await screen.findAllByText(bookingTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(bookingTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: AppointmentsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideAppointmentsFakes(seed),
        provideRouter(
          [{ path: 'page', component: StoreAppointmentsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(BookingRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
