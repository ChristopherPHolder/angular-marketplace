import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { BookingRepositoryFake } from '@marketplace/entities/booking/testing';
import { provideReservationsFakes } from '@marketplace/purchase/reservations/testing';
import { ReservePage } from '../reserve-page/reserve-page';

describe(ReservePage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      Starts: '2026-04-02',
      People: 5,
      'Meeting point': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reserve it' }),
    );

    expect(
      await screen.findByText('It is held for you. We told the seller.'),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(BookingRepositoryFake).getBookings()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Reserve it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(BookingRepositoryFake).getBookings()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(BookingRepositoryFake).refuse(503);
    await fillInForm({
      Starts: '2026-04-02',
      People: 5,
      'Meeting point': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reserve it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideReservationsFakes({ bookings: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(ReservePage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
  }
});
