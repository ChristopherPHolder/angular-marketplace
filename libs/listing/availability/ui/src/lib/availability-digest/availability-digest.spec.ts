import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Booking, bookingTitle } from '@marketplace/entities/booking/model';
import { bookingMother } from '@marketplace/entities/booking/testing';
import { AvailabilityDigest } from '../availability-digest/availability-digest';

describe(AvailabilityDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = bookingMother.list(2);
    mountAvailabilityDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(bookingTitle));
  });

  function mountAvailabilityDigest(total: number, newest: readonly Booking[]) {
    TestBed.createComponent(AvailabilityDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
