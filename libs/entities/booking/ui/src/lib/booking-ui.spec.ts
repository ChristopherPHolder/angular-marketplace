import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { bookingMother } from '@marketplace/entities/booking/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { BookingCard } from './booking-card/booking-card';
import { BookingHeader } from './booking-header/booking-header';
import { BookingHoverCard } from './booking-hover-card/booking-hover-card';
import { BookingLabel } from './booking-label/booking-label';
import { BookingPicker } from './booking-picker/booking-picker';
import { BookingRow } from './booking-row/booking-row';
import { BookingSkeleton } from './booking-skeleton/booking-skeleton';
import { BookingSummary } from './booking-summary/booking-summary';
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

  it('is the heading of its page', async () => {
    mount(BookingHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(BookingLabel);

    expect(await screen.findByText('Requested')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(BookingSummary);

    expect((await screen.findAllByText('Starts')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(BookingHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const bookings = [
      bookingMother.build({
        id: 'demo:1',
        listingName: 'Comet',
        status: 'requested',
      }),
      bookingMother.build({
        id: 'demo:2',
        listingName: 'Zephyr',
        status: 'requested',
      }),
    ];
    TestBed.createComponent(BookingPicker, {
      bindings: [
        inputBinding('bookings', () => bookings),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(BookingSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading bookings');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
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
