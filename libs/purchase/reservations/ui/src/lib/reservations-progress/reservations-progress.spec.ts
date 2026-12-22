import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { BookingStatus } from '@marketplace/entities/booking/model';
import { ReservationsProgress } from '../reservations-progress/reservations-progress';

describe(ReservationsProgress, () => {
  it('shows the whole way with where it is now', async () => {
    mountReservationsProgress('confirmed');

    expect(await screen.findByText('Requested')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Confirmed')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Completed')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });

  it('says only what happened when it left the usual way', async () => {
    mountReservationsProgress('declined');

    expect(await screen.findByText('Declined')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Confirmed')).toBeNull();
  });

  function mountReservationsProgress(status: BookingStatus) {
    TestBed.createComponent(ReservationsProgress, {
      bindings: [inputBinding('status', () => status)],
    });
  }
});
