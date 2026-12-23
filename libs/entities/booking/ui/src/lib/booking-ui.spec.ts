import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { bookingMother } from '@marketplace/entities/booking/testing';
import { screen } from '@testing-library/dom';
import { BookingCard } from './booking-card/booking-card';
import { BookingHighlight } from './booking-highlight/booking-highlight';
import { BookingLabel } from './booking-label/booking-label';
import { BookingRow } from './booking-row/booking-row';
import { BookingTile } from './booking-tile/booking-tile';
import { provideRouter } from '@angular/router';

describe('the views of a booking', () => {
  it('shows a card with a link to it', async () => {
    mount(BookingCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Requested').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', BookingRow],
    ['tile', BookingTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says where it stands', async () => {
    mount(BookingLabel);

    expect(await screen.findByText('Requested')).toBeTruthy();
  });
});

function mount(view: Type<unknown>, link?: string) {
  const booking = bookingMother.build({
    ...{ id: 'demo:1', listingName: 'Comet', status: 'requested' },

    startsAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('booking', () => booking)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
