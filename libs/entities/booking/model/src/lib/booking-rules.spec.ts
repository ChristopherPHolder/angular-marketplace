import type { Booking } from './booking';
import { bookingNights, bookingsClash } from './booking-rules';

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
const create = (changes: Partial<Booking> = {}): Booking => ({
  ...booking,
  ...changes,
});

describe('the rules of a booking', () => {
  const march = (from: number, to: number) => ({
    startsAt: `2026-03-${from}T15:00:00Z`,
    endsAt: `2026-03-${to}T10:00:00Z`,
  });

  it('counts nights, not hours', () => {
    expect(bookingNights(march(10, 13))).toBe(3);
  });

  it('notices two at the same time', () => {
    const first = create({ id: 'demo:1', ...march(10, 13) });

    expect(
      bookingsClash(first, create({ id: 'demo:2', ...march(12, 14) })),
    ).toBe(true);
    expect(
      bookingsClash(first, create({ id: 'demo:2', ...march(13, 14) })),
    ).toBe(false);
    expect(
      bookingsClash(
        first,
        create({ id: 'demo:2', ...march(12, 14), status: 'cancelled' }),
      ),
    ).toBe(false);
  });
});
