import { readBooking } from './read-booking';
import { bookingWords, selectBookings } from './select-bookings';
import type { Booking } from './booking';

const booking: Booking = {
  id: 'demo:1',
  status: 'requested',
  listingId: 'demo:1',
  listingName: 'Somebody',
  guestId: 'demo:1',
  guestName: 'Somebody',
  kind: 'viewing',
  startsAt: '2026-03-09T12:00:00Z',
  endsAt: '2026-03-09T12:00:00Z',
  people: 1,
  place: 'At the entrance',
  bookedAt: '2026-03-09T12:00:00Z',
};

describe(readBooking, () => {
  it('reads what we send, and nothing else', () => {
    expect(readBooking({ ...booking, surprise: true })).toEqual(booking);
  });

  it('refuses it without listingId', () => {
    expect(readBooking({ ...booking, listingId: undefined })).toBeUndefined();
    expect(readBooking({ ...booking, status: 'made-up' })).toBeUndefined();
    expect(readBooking('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readBooking({ ...booking, total: Symbol() })).toEqual(booking);
  });
});

describe(selectBookings, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...booking, id: `demo:${id}` }));
    const all = [booking, ...others];

    expect(bookingWords(booking)).toContain('Somebody');
    expect(
      selectBookings(all, { text: 'somebody', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectBookings(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectBookings(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
